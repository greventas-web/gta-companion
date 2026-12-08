"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { CircleMarker, Map as LeafletMap } from "leaflet";
import * as L from "leaflet";
import { CategoryMark, pinMarkerSvg } from "@/components/map/community/category-icons";
import {
  LandmarkMark,
  landmarkIconFor,
  landmarkIconSvg,
  landmarkLabel,
  landmarkTrackId,
  LANDMARK_MARKER_PX,
  type LandmarkIconId,
} from "@/components/map/community/landmark-icons";
import PinPhotoCard from "@/components/map/community/PinPhotoCard";
import { mapPinHref } from "@/components/map/MapPinLink";
import { expandLayerPins, type RawLayerData } from "@/lib/map/layers";
import { mountPinCanvas, type CanvasPin } from "@/lib/map/pin-canvas";
import { createSpriteStore } from "@/lib/map/pin-sprites";
import {
  categoryById,
  categoryHasDetailPages,
  LANDMARK_FILTERS,
  landmarkTitle,
  MAP_CATEGORIES,
  MAP_GROUPS,
  MAP_ISLAND_BOUNDS,
  MAP_OCEAN,
  MAP_POSTER_EAST,
  MAP_WORLD_HALF,
  tileBaseUrl,
  tileMaxNativeZoom,
  type CompanionPin,
  type LandmarkFilterId,
  type LandmarkRecord,
  type MapCategoryId,
} from "@/lib/map/model";
import { NEAR_ME_RADIUS_M, PRO_PRICE_LABEL } from "@/lib/pro/config";
import { useProHint, useTracked } from "@/lib/pro/tracker";

type Selection =
  | { kind: "companion"; pin: CompanionPin }
  | { kind: "landmark"; landmark: LandmarkRecord; icon: LandmarkIconId };

type Props = {
  curated: CompanionPin[];
  focusPin: string;
  focusEntity: string;
  focusSlug: string;
  /** ?layer=<id>: switch that layer on and frame it. */
  focusLayer?: string;
};

/** Tracked id for a pin: the mission's own id when it has one, else the pin id. */
function pinTrackId(pin: CompanionPin): string {
  if (pin.entityType === "mission" && pin.entitySlug) return `mission:${pin.entitySlug}`;
  return `pin:${pin.id}`;
}

const gameCrs = L.extend({}, L.CRS.Simple, {
  transformation: new L.Transformation(1 / 32, 512, -1 / 32, 512),
}) as L.CRS;

/** Marker size on the canvas. Hand-placed pins are larger than bulk-layer pins. */
const CORE_PIN_PX = 38;
const LAYER_PIN_PX = 28;

function spriteSource(key: string, done: boolean) {
  if (key.startsWith("lm:")) {
    return { svg: landmarkIconSvg(key.slice(3) as LandmarkIconId, done), size: LANDMARK_MARKER_PX };
  }
  if (key.startsWith("core:")) {
    return { svg: pinMarkerSvg(key.slice(5) as MapCategoryId, done, CORE_PIN_PX), size: CORE_PIN_PX };
  }
  if (key.startsWith("layer:")) {
    return { svg: pinMarkerSvg(key.slice(6) as MapCategoryId, done, LAYER_PIN_PX), size: LAYER_PIN_PX };
  }
  return null;
}

/** Move the point clear of the desktop sidebar, and above the mobile drawer. */
function focusMap(map: LeafletMap, x: number, y: number, zoomIn: boolean) {
  const size = map.getSize();
  const mobile = size.x < 768;
  const zoom = zoomIn ? Math.max(map.getZoom(), 4) : map.getZoom();
  const projected = map.project([y, x], zoom);
  const shiftX = mobile ? 0 : Math.min(160, size.x * 0.14);
  const shiftY = mobile ? size.y * 0.18 : 0;
  map.setView(map.unproject(projected.add(L.point(-shiftX, shiftY)), zoom), zoom, { animate: true });
}

export default function CommunityMap({
  curated,
  focusPin,
  focusEntity,
  focusSlug,
  focusLayer = "",
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const curatedRef = useRef(curated);
  const asideRef = useRef<HTMLElement>(null);
  const focusRef = useRef({ pin: focusPin, entity: focusEntity, slug: focusSlug });
  const mapRef = useRef<LeafletMap | null>(null);
  const pinCanvas = useRef<ReturnType<typeof mountPinCanvas> | null>(null);
  const catalogRef = useRef<Map<string, CompanionPin>>(new Map());
  const nearMeRef = useRef(false);
  const landmarksRef = useRef<LandmarkRecord[]>([]);
  const landmarkTypesRef = useRef<LandmarkFilterId[]>(LANDMARK_FILTERS.map((item) => item.id));
  const draftMarker = useRef<CircleMarker | null>(null);
  const highlightMarker = useRef<CircleMarker | null>(null);
  const suggestingRef = useRef(false);
  const onDraftRef = useRef<(x: number, y: number) => void>(() => undefined);
  const onMoveRef = useRef<(x: number, y: number) => void>(() => undefined);
  const nearMeCircle = useRef<L.Circle | null>(null);
  const { set: tracked, toggle: toggleTracked } = useTracked();
  const pro = useProHint();
  const [nearMe, setNearMe] = useState(false);
  const [center, setCenter] = useState<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);
  const [landmarks, setLandmarks] = useState<LandmarkRecord[]>([]);
  const [approved, setApproved] = useState<CompanionPin[]>([]);
  const [layerPins, setLayerPins] = useState<CompanionPin[]>([]);
  const [landmarksReady, setLandmarksReady] = useState(false);
  const [enabled, setEnabled] = useState<MapCategoryId[]>(() =>
    MAP_CATEGORIES.filter((category) => category.defaultOn).map((category) => category.id)
  );
  const [landmarkTypes, setLandmarkTypes] = useState<LandmarkFilterId[]>(
    LANDMARK_FILTERS.map((item) => item.id)
  );
  const [search, setSearch] = useState("");
  const [hideFound, setHideFound] = useState(false);
  const [picked, setPicked] = useState<Selection | null>(null);
  const [dismissedFocus, setDismissedFocus] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    return desktop || Boolean(focusPin || (focusEntity && focusSlug));
  });
  const [suggesting, setSuggesting] = useState(false);
  const [draft, setDraft] = useState<{ x: number; y: number } | null>(null);
  const [category, setCategory] = useState<MapCategoryId>("locations");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [entitySlug, setEntitySlug] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState("");

  const focusKey = `${focusPin}|${focusEntity}|${focusSlug}`;
  const [focusStamp, setFocusStamp] = useState(focusKey);
  if (focusStamp !== focusKey) {
    setFocusStamp(focusKey);
    setPicked(null);
    setDismissedFocus(false);
  }

  /** Hand-placed pins, the bulk layers and approved community pins. */
  const catalog = useMemo(() => [...curated, ...layerPins, ...approved], [approved, curated, layerPins]);
  const enabledSet = useMemo(() => new Set<MapCategoryId>(enabled), [enabled]);

  const focusSelection = useMemo<Selection | null>(() => {
    if (focusPin.startsWith("landmark:")) {
      const landmark = landmarks.find((item) => item.id === focusPin.slice("landmark:".length));
      if (!landmark) return null;
      const icon = landmarkIconFor(landmark.tags, LANDMARK_FILTERS.map((item) => item.id)) ?? "place";
      return { kind: "landmark", landmark, icon };
    }
    const matches = focusPin
      ? catalog.filter((pin) => pin.id === focusPin)
      : focusEntity && focusSlug
        ? catalog.filter((pin) => pin.entityType === focusEntity && pin.entitySlug === focusSlug)
        : [];
    if (matches.length === 0) return null;
    return { kind: "companion", pin: matches[0] };
  }, [catalog, focusEntity, focusPin, focusSlug, landmarks]);

  const selected = picked ?? (dismissedFocus ? null : focusSelection);

  // A link to a pin or layer switches that layer on, even when it starts off.
  // Adjusted during render, keyed on what the link points at, so it runs once per link.
  const wantedLayers: MapCategoryId[] = [];
  if (focusSelection?.kind === "companion") wantedLayers.push(focusSelection.pin.category);
  if (focusLayer && categoryById(focusLayer)) wantedLayers.push(focusLayer as MapCategoryId);
  const wantedKey = wantedLayers.join(",");
  const [wantedStamp, setWantedStamp] = useState("");
  if (wantedKey && wantedStamp !== wantedKey) {
    setWantedStamp(wantedKey);
    if (focusLayer && categoryById(focusLayer) && !focusSelection) {
      // A "show all on the map" link shows just that layer, so the pins are easy to read.
      setEnabled([focusLayer as MapCategoryId]);
    } else {
      const missing = wantedLayers.filter((id) => !enabled.includes(id));
      if (missing.length > 0) setEnabled([...enabled, ...missing]);
    }
  }

  useEffect(() => {
    suggestingRef.current = suggesting;
  }, [suggesting]);

  useEffect(() => {
    nearMeRef.current = nearMe && pro;
  }, [nearMe, pro]);

  useEffect(() => {
    curatedRef.current = curated;
    landmarksRef.current = landmarks;
    landmarkTypesRef.current = landmarkTypes;
    focusRef.current = { pin: focusPin, entity: focusEntity, slug: focusSlug };
    onDraftRef.current = (x, y) => setDraft({ x, y });
    onMoveRef.current = (x, y) => {
      if (nearMeRef.current) setCenter({ x, y });
    };
  });

  useEffect(() => {
    let cancel = false;
    fetch("/maps/landmarks.json")
      .then((response) => response.json())
      .then((data: LandmarkRecord[]) => {
        if (!cancel) setLandmarks(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancel) setLandmarks([]);
      })
      .finally(() => {
        if (!cancel) setLandmarksReady(true);
      });
    fetch("/maps/layer-pins.json")
      .then((response) => (response.ok ? response.json() : { version: 1, pins: [] }))
      .then((data: RawLayerData) => {
        if (!cancel) setLayerPins(expandLayerPins(data));
      })
      .catch(() => undefined);
    fetch("/api/map/submissions")
      .then((response) => (response.ok ? response.json() : { pins: [] }))
      .then((body: { pins?: CompanionPin[] }) => {
        if (!cancel) setApproved(Array.isArray(body.pins) ? body.pins : []);
      })
      .catch(() => undefined);
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let map: LeafletMap | null = null;
    const nativeZoom = tileMaxNativeZoom();
    map = L.map(frame, {
      crs: gameCrs,
      minZoom: 0,
      maxZoom: Math.max(6, nativeZoom),
      maxBounds: L.latLngBounds(
        [MAP_ISLAND_BOUNDS.south - 1200, MAP_ISLAND_BOUNDS.west - 1200],
        [MAP_ISLAND_BOUNDS.north + 1200, MAP_POSTER_EAST]
      ),
      maxBoundsViscosity: 1,
      zoomControl: false,
      attributionControl: true,
      zoomSnap: 0.25,
      wheelPxPerZoomLevel: 70,
    });
    L.control.zoom({ position: "topright" }).addTo(map);
    L.tileLayer(`${tileBaseUrl()}/{z}/{z},{y},{x}.jpg`, {
      className: "companion-tiles",
      opacity: 1,
      tileSize: 256,
      minZoom: 0,
      maxZoom: Math.max(6, nativeZoom),
      maxNativeZoom: nativeZoom,
      noWrap: true,
      bounds: L.latLngBounds(
        [-MAP_WORLD_HALF, -MAP_WORLD_HALF],
        [MAP_WORLD_HALF, MAP_POSTER_EAST]
      ),
      errorTileUrl: "/maps/empty-tile.png",
      attribution:
        'Tiles and landmarks by <a href="https://gtadb.org" rel="noopener noreferrer">gtadb.org and all contributors</a> (CC BY 4.0). Unofficial. Grand Theft Auto VI by Rockstar Games.',
    }).addTo(map);
    map.attributionControl.setPrefix("Leaflet");
    const spriteFor = createSpriteStore(spriteSource, () => pinCanvas.current?.repaint());
    pinCanvas.current = mountPinCanvas(map, {
      spriteFor,
      allowPick: () => !suggestingRef.current,
      onPin: (id, group) => {
        setDismissedFocus(false);
        setSheetOpen(true);
        if (group === "landmark") {
          const landmark = landmarksRef.current.find((item) => item.id === id);
          if (!landmark) return;
          const icon = landmarkIconFor(landmark.tags, landmarkTypesRef.current) ?? "place";
          setPicked({ kind: "landmark", landmark, icon });
          if (map.getSize().x < 768) focusMap(map, landmark.x, landmark.y, false);
          return;
        }
        const pin = catalogRef.current.get(id);
        if (!pin) return;
        setPicked({ kind: "companion", pin });
        if (map.getSize().x < 768) focusMap(map, pin.x, pin.y, false);
      },
      onCluster: (x, y) => {
        map.setView([y, x], Math.min(map.getZoom() + 1.25, map.getMaxZoom()), { animate: true });
      },
    });
    // Cover the poster's legend sheet. It shares tiles with the east water,
    // so a tile bound alone still paints the left edge of the panel.
    const maskPane = map.createPane("oceanMask");
    maskPane.style.zIndex = "250";
    maskPane.style.pointerEvents = "none";
    L.rectangle(
      [
        [-MAP_WORLD_HALF, MAP_POSTER_EAST],
        [MAP_WORLD_HALF, MAP_WORLD_HALF],
      ],
      {
        pane: "oceanMask",
        stroke: false,
        fillColor: MAP_OCEAN,
        fillOpacity: 1,
        interactive: false,
      }
    ).addTo(map);
    // Fit every companion pin, not the extra ocean around the island. The wider
    // frame was zoomed out onto the flat low-zoom water, which read as a pale map.
    const framePins = () => {
      const size = map.getSize();
      if (size.x < 40 || size.y < 40) return;
      const desktop = size.x >= 768;
      const points = curatedRef.current.map((pin) => L.latLng(pin.y, pin.x));
      const bounds =
        points.length > 0
          ? L.latLngBounds(points).pad(0.08)
          : L.latLngBounds(
              [MAP_ISLAND_BOUNDS.south, MAP_ISLAND_BOUNDS.west],
              [MAP_ISLAND_BOUNDS.north, MAP_ISLAND_BOUNDS.east]
            );
      map.fitBounds(bounds, {
        paddingTopLeft: L.point(desktop ? 340 : 20, desktop ? 28 : 48),
        paddingBottomRight: L.point(28, desktop ? 24 : 72),
        animate: false,
        maxZoom: 3,
      });
      // A narrow phone would otherwise snap to zoom 0 and collapse the icons
      // into clusters. 0.25 still fits the island and keeps every icon drawn.
      if (map.getZoom() < 0.25) map.setZoom(0.25, { animate: false });
    };
    framePins();
    requestAnimationFrame(() => {
      // Strict mode remounts the map. Ignore a callback whose map is gone.
      if (mapRef.current !== map) return;
      map.invalidateSize(false);
      const focus = focusRef.current;
      const landmarkFocus = focus.pin.startsWith("landmark:");
      if (!landmarkFocus && (focus.pin || (focus.entity && focus.slug))) return;
      const pane = map.getPane("mapPane") as (HTMLElement & { _leaflet_pos?: unknown }) | undefined;
      if (!pane?._leaflet_pos) return;
      framePins();
    });
    map.on("click", (event) => {
      if (!suggestingRef.current) return;
      onDraftRef.current(event.latlng.lng, event.latlng.lat);
    });
    map.on("moveend", () => {
      const point = map?.getCenter();
      if (point) onMoveRef.current(point.lng, point.lat);
    });
    mapRef.current = map;
    setReady(true);

    return () => {
      pinCanvas.current?.destroy();
      pinCanvas.current = null;
      map?.remove();
      mapRef.current = null;
      draftMarker.current = null;
      highlightMarker.current = null;
      nearMeCircle.current = null;
      setReady(false);
    };
  }, []);

  const nearMeOn = nearMe && pro && center !== null;

  const companionPins = useMemo(() => {
    let visible = catalog.filter((pin) => enabledSet.has(pin.category));
    if (hideFound) visible = visible.filter((pin) => !tracked.has(pinTrackId(pin)));
    if (!nearMeOn || !center) return visible;
    return visible.filter(
      (pin) =>
        !tracked.has(pinTrackId(pin)) &&
        Math.hypot(pin.x - center.x, pin.y - center.y) <= NEAR_ME_RADIUS_M
    );
  }, [catalog, center, enabledSet, hideFound, nearMeOn, tracked]);

  const nearestLeft = useMemo(() => {
    if (!nearMeOn || !center) return [];
    return companionPins
      .map((pin) => ({ pin, distance: Math.hypot(pin.x - center.x, pin.y - center.y) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 6);
  }, [center, companionPins, nearMeOn]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    nearMeCircle.current?.remove();
    nearMeCircle.current = null;
    if (!nearMeOn || !center) return;
    nearMeCircle.current = L.circle([center.y, center.x], {
      radius: NEAR_ME_RADIUS_M,
      weight: 1.5,
      color: "#34d399",
      fillColor: "#34d399",
      fillOpacity: 0.06,
      interactive: false,
    }).addTo(map);
  }, [center, nearMeOn, ready]);

  useEffect(() => {
    catalogRef.current = new Map(catalog.map((pin) => [pin.id, pin]));
  }, [catalog]);

  // ?layer=<id> frames every pin of that layer once the layer file has loaded.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || !focusLayer || focusPin || (focusEntity && focusSlug)) return;
    const points = layerPins.filter((pin) => pin.category === focusLayer).map((pin) => [pin.y, pin.x] as [number, number]);
    if (points.length === 0) return;
    const size = map.getSize();
    const desktop = size.x >= 768;
    map.fitBounds(L.latLngBounds(points).pad(0.1), {
      paddingTopLeft: L.point(desktop ? 340 : 20, desktop ? 28 : 48),
      paddingBottomRight: L.point(28, desktop ? 24 : 72),
      animate: false,
      maxZoom: 4,
    });
  }, [focusEntity, focusLayer, focusPin, focusSlug, layerPins, ready]);

  /** Everything drawn on the pin canvas. Rebuilt only when a layer, filter or done mark changes. */
  const canvasPins = useMemo(() => {
    const out: CanvasPin[] = [];
    for (const landmark of landmarks) {
      const icon = landmarkIconFor(landmark.tags, landmarkTypes);
      if (!icon) continue;
      const done = tracked.has(landmarkTrackId(landmark.id));
      if (hideFound && done) continue;
      out.push({
        id: landmark.id,
        group: "landmark",
        x: landmark.x,
        y: landmark.y,
        sprite: `lm:${icon}`,
        done,
        title: landmarkTitle(landmark.name).title,
      });
    }
    for (const pin of companionPins) {
      const done = tracked.has(pinTrackId(pin));
      const layer = categoryById(pin.category)?.layer ?? false;
      out.push({
        id: pin.id,
        group: layer ? "layer" : "core",
        x: pin.x,
        y: pin.y,
        sprite: `${layer ? "layer" : "core"}:${pin.category}`,
        done,
        title: done ? `${pin.title} · done` : pin.title,
      });
    }
    return out;
  }, [companionPins, hideFound, landmarkTypes, landmarks, tracked]);

  useEffect(() => {
    pinCanvas.current?.set(canvasPins);
  }, [canvasPins, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    draftMarker.current?.remove();
    draftMarker.current = null;
    if (!suggesting || !draft) return;
    draftMarker.current = L.circleMarker([draft.y, draft.x], {
      radius: 10,
      weight: 2,
      color: "#ffffff",
      fillColor: "#f472b6",
      fillOpacity: 1,
      interactive: false,
    }).addTo(map);
  }, [draft, ready, suggesting]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    highlightMarker.current?.remove();
    highlightMarker.current = null;
    if (!selected || suggesting) return;
    if (
      selected.kind === "companion" &&
      (!enabledSet.has(selected.pin.category) ||
        (hideFound && tracked.has(pinTrackId(selected.pin))))
    ) {
      return;
    }
    const point = selected.kind === "landmark" ? selected.landmark : selected.pin;
    highlightMarker.current = L.circleMarker([point.y, point.x], {
      radius: 18,
      weight: 2,
      color: "#ffffff",
      fillColor: "#c084fc",
      fillOpacity: 0.12,
      interactive: false,
    }).addTo(map);
  }, [enabledSet, hideFound, ready, selected, suggesting, tracked]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const matches = focusPin
      ? catalog.filter((pin) => pin.id === focusPin)
      : focusEntity && focusSlug
        ? catalog.filter((pin) => pin.entityType === focusEntity && pin.entitySlug === focusSlug)
        : [];
    if (matches.length === 0) return;
    if (matches.length === 1) {
      map.setView([matches[0].y, matches[0].x], 4);
    } else {
      map.fitBounds(
        L.latLngBounds(matches.map((pin) => [pin.y, pin.x] as [number, number])),
        { padding: [40, 40], maxZoom: 4 }
      );
    }
  }, [catalog, focusEntity, focusPin, focusSlug, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || !focusPin.startsWith("landmark:")) return;
    const landmark = landmarks.find((item) => item.id === focusPin.slice("landmark:".length));
    if (!landmark) return;
    map.setView([landmark.y, landmark.x], 4);
  }, [focusPin, landmarks, ready]);

  const results = useMemo(
    () =>
      buildResults(
        search,
        search.trim() ? catalog : companionPins,
        landmarks,
        landmarkTypes
      ),
    [catalog, companionPins, landmarkTypes, landmarks, search]
  );

  function nextUnfound(pin: CompanionPin): CompanionPin | null {
    const pool = catalog.filter((item) => item.category === pin.category);
    const start = pool.findIndex((item) => item.id === pin.id);
    if (pool.length === 0) return null;
    const from = start < 0 ? 0 : start;
    for (let step = 1; step <= pool.length; step += 1) {
      const candidate = pool[(from + step) % pool.length];
      if (candidate.id === pin.id) continue;
      if (!tracked.has(pinTrackId(candidate))) return candidate;
    }
    return null;
  }

  function flyTo(x: number, y: number) {
    const map = mapRef.current;
    if (!map) return;
    focusMap(map, x, y, true);
    asideRef.current?.scrollTo({ top: 0 });
  }

  function openSelection(x: number, y: number, selection: Selection) {
    if (selection.kind === "companion" && !enabled.includes(selection.pin.category)) {
      const categoryId = selection.pin.category;
      setEnabled((current) => (current.includes(categoryId) ? current : [...current, categoryId]));
    }
    if (selection.kind === "landmark" && selection.icon !== "place") {
      const typeId = selection.icon;
      setLandmarkTypes((current) => (current.includes(typeId) ? current : [...current, typeId]));
    }
    flyTo(x, y);
    setPicked(selection);
    setDismissedFocus(false);
    setSheetOpen(true);
  }

  function toggleCategory(id: MapCategoryId) {
    setEnabled((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function setGroup(ids: MapCategoryId[], on: boolean) {
    setEnabled((current) => {
      const rest = current.filter((item) => !ids.includes(item));
      return on ? [...rest, ...ids] : rest;
    });
  }

  function showAllCategories() {
    setEnabled(MAP_CATEGORIES.map((item) => item.id));
    setLandmarkTypes(LANDMARK_FILTERS.map((item) => item.id));
  }

  function hideAllCategories() {
    setEnabled([]);
    setLandmarkTypes([]);
  }

  function onlyCategory(id: MapCategoryId) {
    setEnabled([id]);
  }

  function toggleLandmarkType(id: LandmarkFilterId) {
    setLandmarkTypes((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function onlyLandmarkType(id: LandmarkFilterId) {
    setLandmarkTypes([id]);
  }

  function nextLandmark(current: LandmarkRecord, icon: LandmarkIconId): LandmarkRecord | null {
    const all = LANDMARK_FILTERS.map((entry) => entry.id);
    const pool = landmarks.filter((item) => landmarkIconFor(item.tags, all) === icon);
    const start = pool.findIndex((item) => item.id === current.id);
    if (pool.length === 0) return null;
    const from = start < 0 ? 0 : start;
    for (let step = 1; step <= pool.length; step += 1) {
      const candidate = pool[(from + step) % pool.length];
      if (candidate.id === current.id) continue;
      if (!tracked.has(landmarkTrackId(candidate.id))) return candidate;
    }
    return null;
  }

  async function submitSuggestion(event: FormEvent) {
    event.preventDefault();
    if (!draft) {
      setFormError("Tap the map to drop a pin.");
      return;
    }
    setSending(true);
    setFormError("");
    setFormMessage("");
    try {
      const response = await fetch("/api/map/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          title,
          description,
          x: draft.x,
          y: draft.y,
          entitySlug,
          sourceUrl,
          submitterName,
          website,
          startedAt,
        }),
      });
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setFormError(body?.error || "Could not send that suggestion.");
        return;
      }
      setFormMessage("Submitted for review. It stays off the public map until a moderator approves it.");
      setTitle("");
      setDescription("");
      setEntitySlug("");
      setSourceUrl("");
      setSubmitterName("");
      setDraft(null);
      setSuggesting(false);
    } catch {
      setFormError("Could not send that suggestion.");
    } finally {
      setSending(false);
    }
  }

  const checklist = useMemo(() => {
    const totals = Object.fromEntries(
      MAP_CATEGORIES.map((item) => [item.id, { found: 0, total: 0 }])
    ) as Record<MapCategoryId, { found: number; total: number }>;
    let shown = 0;
    let shownFound = 0;
    for (const pin of catalog) {
      const row = totals[pin.category];
      if (!row) continue;
      const done = tracked.has(pinTrackId(pin));
      row.total += 1;
      if (done) row.found += 1;
      if (!enabledSet.has(pin.category)) continue;
      shown += 1;
      if (done) shownFound += 1;
    }
    const pct = shown === 0 ? 0 : Math.round((shownFound / shown) * 100);
    return { totals, shown, shownFound, pct };
  }, [catalog, enabledSet, tracked]);

  const landmarkChecklist = useMemo(() => {
    const totals = Object.fromEntries(
      LANDMARK_FILTERS.map((item) => [item.id, { found: 0, total: 0 }])
    ) as Record<LandmarkFilterId, { found: number; total: number }>;
    const seen = new Set<string>();
    let shown = 0;
    let shownFound = 0;
    for (const landmark of landmarks) {
      const done = tracked.has(landmarkTrackId(landmark.id));
      for (const filter of LANDMARK_FILTERS) {
        if (!landmark.tags.includes(filter.id)) continue;
        totals[filter.id].total += 1;
        if (done) totals[filter.id].found += 1;
      }
      if (!landmarkIconFor(landmark.tags, landmarkTypes) || seen.has(landmark.id)) continue;
      seen.add(landmark.id);
      shown += 1;
      if (done) shownFound += 1;
    }
    const pct = shown === 0 ? 0 : Math.round((shownFound / shown) * 100);
    return { totals, shown, shownFound, pct };
  }, [landmarkTypes, landmarks, tracked]);

  return (
    <div className="companion-map relative isolate z-0 h-full w-full overflow-hidden bg-[#2c66a5]">
      <div ref={frameRef} className="absolute inset-0" aria-label="Leonida map" role="application" />

      <div className="pointer-events-none absolute left-2 right-16 top-2 z-[400] md:left-[364px]">
        <p className="pointer-events-auto inline-block max-w-full rounded-2xl bg-black/75 px-3 py-2 text-[11px] leading-4 text-zinc-200 shadow-lg">
          Unofficial. Tiles and landmarks by{" "}
          <a className="text-violet-200 underline decoration-violet-300/50" href="https://gtadb.org" rel="noopener noreferrer">
            gtadb.org and all contributors
          </a>{" "}
          (CC BY 4.0). Rockstar Games made Grand Theft Auto VI.
        </p>
      </div>

      {sheetOpen ? null : (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="fixed bottom-3 left-3 z-[1100] rounded-full border border-violet-300/30 bg-[#140a22]/95 px-4 py-2 text-sm font-semibold text-white shadow-lg md:hidden"
        >
          Checklist
        </button>
      )}

      <aside
        ref={asideRef}
        className={`${sheetOpen ? "flex" : "hidden"} fixed inset-x-0 bottom-0 z-[1050] max-h-[min(62vh,560px)] flex-col overflow-y-auto rounded-t-3xl border border-violet-300/20 bg-[#100816]/95 text-white shadow-2xl backdrop-blur md:absolute md:inset-y-3 md:left-3 md:right-auto md:z-[450] md:max-h-none md:w-[340px] md:rounded-3xl`}
      >
        <div className="sticky top-0 z-10 space-y-2 border-b border-white/10 bg-[#100816]/95 p-3 backdrop-blur md:p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-200">Checklist</p>
              <p className="mt-0.5 text-2xl font-black tabular-nums leading-none">{checklist.pct}%</p>
              <p className="mt-1 text-[11px] text-zinc-400">
                {checklist.shownFound} / {checklist.shown} marked
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                aria-pressed={hideFound}
                onClick={() => setHideFound((value) => !value)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  hideFound ? "bg-zinc-200 text-black" : "border border-white/20 text-zinc-100"
                }`}
              >
                Hide found
              </button>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-zinc-100 md:hidden"
              >
                Hide
              </button>
            </div>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={checklist.pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${checklist.shownFound} of ${checklist.shown} pins in the layers that are on, marked done`}
          >
            <div className="h-full rounded-full bg-emerald-400" style={{ width: `${checklist.pct}%` }} />
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200">Landmarks</p>
              <p className="text-[11px] tabular-nums text-zinc-400">
                {landmarkChecklist.shownFound} / {landmarkChecklist.shown}
              </p>
            </div>
            <div
              className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-valuenow={landmarkChecklist.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${landmarkChecklist.shownFound} of ${landmarkChecklist.shown} landmarks in the layers that are on, marked done`}
            >
              <div className="h-full rounded-full bg-fuchsia-400" style={{ width: `${landmarkChecklist.pct}%` }} />
            </div>
          </div>
          <label className="block">
            <span className="sr-only">Search the map</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search places"
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm outline-none ring-violet-400/40 placeholder:text-zinc-500 focus:ring-2"
            />
          </label>
        </div>
        <div className="flex flex-col gap-3 p-3 md:p-4">

        {selected ? (
          <SelectionCard
            selection={selected}
            done={
              selected.kind === "companion"
                ? tracked.has(pinTrackId(selected.pin))
                : tracked.has(landmarkTrackId(selected.landmark.id))
            }
            onToggleDone={() =>
              toggleTracked(
                selected.kind === "companion"
                  ? pinTrackId(selected.pin)
                  : landmarkTrackId(selected.landmark.id)
              )
            }
            hasNext={
              selected.kind === "companion"
                ? nextUnfound(selected.pin) !== null
                : nextLandmark(selected.landmark, selected.icon) !== null
            }
            onNext={() => {
              if (selected.kind === "companion") {
                const next = nextUnfound(selected.pin);
                if (!next) return;
                openSelection(next.x, next.y, { kind: "companion", pin: next });
                return;
              }
              const next = nextLandmark(selected.landmark, selected.icon);
              if (!next) return;
              openSelection(next.x, next.y, { kind: "landmark", landmark: next, icon: selected.icon });
            }}
            onClose={() => {
              setPicked(null);
              setDismissedFocus(true);
            }}
          />
        ) : null}

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSuggesting((value) => !value);
              setFormError("");
              setFormMessage("");
            }}
            className={`rounded-full px-3 py-2 text-sm font-semibold ${
              suggesting
                ? "bg-fuchsia-500 text-white"
                : "border border-violet-300/40 bg-violet-500/20 text-violet-50"
            }`}
          >
            {suggesting ? "Cancel pin" : "Suggest a location"}
          </button>
          {suggesting ? (
            <p className="text-xs leading-4 text-violet-100">Tap the map to drop a pin.</p>
          ) : null}
        </div>

        {suggesting ? (
          <form onSubmit={submitSuggestion} className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-3">
            <label className="block text-xs text-zinc-400">
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value as MapCategoryId)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#1a1024] px-2 py-2 text-sm text-white"
              >
                {MAP_CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <Field label="Title" value={title} onChange={setTitle} maxLength={80} />
            <label className="block text-xs text-zinc-400">
              Short description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={500}
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-white/10 bg-black/40 px-2 py-2 text-sm text-white outline-none"
              />
            </label>
            {categoryHasDetailPages(category) ? (
              <Field
                label="Database slug, optional"
                value={entitySlug}
                onChange={setEntitySlug}
                maxLength={80}
                placeholder="jack-of-hearts"
              />
            ) : null}
            <Field
              label="Source link, optional"
              value={sourceUrl}
              onChange={setSourceUrl}
              maxLength={400}
              placeholder="https://"
            />
            <Field label="Name, optional" value={submitterName} onChange={setSubmitterName} maxLength={60} />
            <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </label>
            <p className="text-[11px] text-zinc-500">
              {draft
                ? `Pin at ${draft.x.toFixed(0)}, ${draft.y.toFixed(0)}`
                : "No pin yet."}
            </p>
            {formError ? <p className="text-xs text-rose-300">{formError}</p> : null}
            {formMessage ? <p className="text-xs text-emerald-300">{formMessage}</p> : null}
            <button
              type="submit"
              disabled={sending || !draft}
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              {sending ? "Sending…" : "Submit for review"}
            </button>
          </form>
        ) : formMessage ? (
          <p className="text-xs leading-5 text-emerald-300">{formMessage}</p>
        ) : null}

        <section className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
              What&apos;s left near me
            </h2>
            {pro ? (
              <button
                type="button"
                aria-pressed={nearMe}
                onClick={() => {
                  const map = mapRef.current;
                  if (map && !nearMe) {
                    const point = map.getCenter();
                    setCenter({ x: point.lng, y: point.lat });
                  }
                  setNearMe((value) => !value);
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  nearMe ? "bg-emerald-400 text-black" : "border border-emerald-300/40 text-emerald-100"
                }`}
              >
                {nearMe ? "On" : "Off"}
              </button>
            ) : (
              <Link
                href="/pro"
                className="rounded-full border border-emerald-300/40 px-3 py-1 text-xs font-semibold text-emerald-100"
              >
                Pro · {PRO_PRICE_LABEL}
              </Link>
            )}
          </div>
          {nearMeOn ? (
            <>
              <p className="mt-1 text-[11px] text-zinc-400">
                Map center · {(NEAR_ME_RADIUS_M / 1000).toFixed(1)} km · {companionPins.length} left
              </p>
              <ul className="mt-2 space-y-1">
                {nearestLeft.map(({ pin, distance }) => (
                  <li key={pin.id}>
                    <button
                      type="button"
                      onClick={() => openSelection(pin.x, pin.y, { kind: "companion", pin })}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left text-xs hover:bg-white/5"
                    >
                      <span className="min-w-0 truncate">{pin.title}</span>
                      <span className="shrink-0 text-zinc-500">{Math.round(distance)} m</span>
                    </button>
                  </li>
                ))}
                {nearestLeft.length === 0 ? (
                  <li className="px-2 py-1 text-xs text-zinc-500">All done here.</li>
                ) : null}
              </ul>
            </>
          ) : null}
        </section>

        <fieldset>
          <legend className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-200">
            Layers
          </legend>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={showAllCategories}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-zinc-100"
            >
              Show all
            </button>
            <button
              type="button"
              onClick={hideAllCategories}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-zinc-100"
            >
              Hide all
            </button>
          </div>
          <div className="mt-2 space-y-1">
            {MAP_GROUPS.map((group) => {
              const items = MAP_CATEGORIES.filter((item) => item.group === group.id);
              if (items.length === 0) return null;
              const on = items.filter((item) => enabledSet.has(item.id)).length;
              const open = items.some((item) => !item.layer) || items.some((item) => item.defaultOn);
              return (
                <details key={group.id} open={open} className="group rounded-xl">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-1 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:bg-white/5">
                    <span>{group.label}</span>
                    <span className="flex items-center gap-2 normal-case tracking-normal">
                      <span className="tabular-nums text-zinc-500">{on}/{items.length}</span>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          setGroup(items.map((item) => item.id), on < items.length);
                        }}
                        className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200 hover:bg-white/10"
                      >
                        {on < items.length ? "All on" : "All off"}
                      </button>
                    </span>
                  </summary>
                  <div className="space-y-0.5 pl-1">
                    {items.map((item) => {
                      const row = checklist.totals[item.id];
                      const complete = row.total > 0 && row.found === row.total;
                      return (
                        <div key={item.id} className="flex items-center gap-1 rounded-xl py-0.5 text-xs text-zinc-200">
                          <label className="flex min-w-0 flex-1 items-center gap-2">
                            <input
                              type="checkbox"
                              checked={enabledSet.has(item.id)}
                              onChange={() => toggleCategory(item.id)}
                              className="accent-violet-400"
                            />
                            <CategoryMark id={item.id} />
                            <span className="min-w-0 truncate">{item.label}</span>
                          </label>
                          <span className={`shrink-0 tabular-nums ${complete ? "text-emerald-300" : "text-zinc-500"}`}>
                            {item.layer && layerPins.length === 0 ? "…" : `${row.found}/${row.total}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => onlyCategory(item.id)}
                            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200 hover:bg-white/10"
                            aria-label={`Only ${item.label}`}
                          >
                            Only
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200">Landmark types</p>
          <div className="mt-1 space-y-0.5">
            {LANDMARK_FILTERS.map((item) => {
              const row = landmarkChecklist.totals[item.id];
              const complete = row.total > 0 && row.found === row.total;
              return (
                <div key={item.id} className="flex items-center gap-1 rounded-xl py-0.5 text-xs text-zinc-200">
                  <label className="flex min-w-0 flex-1 items-center gap-2">
                    <input
                      type="checkbox"
                      checked={landmarkTypes.includes(item.id)}
                      onChange={() => toggleLandmarkType(item.id)}
                      className="accent-violet-400"
                    />
                    <LandmarkMark id={item.id} />
                    <span className="min-w-0 truncate">{item.label}</span>
                  </label>
                  <span className={`shrink-0 tabular-nums ${complete ? "text-emerald-300" : "text-zinc-500"}`}>
                    {landmarksReady ? `${row.found}/${row.total}` : "…"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onlyLandmarkType(item.id)}
                    className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-200 hover:bg-white/10"
                    aria-label={`Only ${item.label}`}
                  >
                    Only
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mt-1 text-[11px] text-zinc-500">
            {landmarksReady
              ? "Icons for each gtadb.org landmark. They group only when zoomed all the way out. CC BY 4.0."
              : "Loading landmarks…"}
          </p>
        </fieldset>

        <ul className="space-y-1 pb-10 md:pb-0">
          {results.map((result) => (
            <li key={result.key}>
              <button
                type="button"
                onClick={() => openSelection(result.x, result.y, result.selection)}
                className="w-full rounded-xl px-2 py-2 text-left hover:bg-white/5"
              >
                <span className="block truncate text-sm font-medium">{result.title}</span>
                <span className="block truncate text-[11px] text-zinc-400">{result.subtitle}</span>
              </button>
            </li>
          ))}
          {results.length === 0 ? (
            <li className="px-2 py-2 text-xs text-zinc-500">Nothing matches that search.</li>
          ) : null}
        </ul>
        </div>
      </aside>

      <style>{`
        .companion-map .leaflet-container {
          height: 100%;
          width: 100%;
          background: #143e66;
          font: inherit;
        }
        .companion-map .leaflet-tile-pane,
        .companion-map .leaflet-tile-container,
        .companion-map .companion-tiles,
        .companion-map .leaflet-tile {
          opacity: 1;
          filter: none;
          mix-blend-mode: normal;
        }
        .companion-map .leaflet-control-attribution {
          max-width: min(100% - 1rem, 28rem);
          white-space: normal;
          background: rgba(8, 6, 16, 0.82);
          color: #d4d4d8;
        }
        .companion-map .companion-pin-icon {
          background: transparent;
          border: none;
          line-height: 0;
        }
        .companion-map .companion-pin {
          display: block;
          line-height: 0;
          filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.5));
        }
        .companion-map .companion-pin.is-done {
          opacity: 0.45;
          filter: grayscale(1) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.3));
        }
        .companion-map .companion-pin-icon:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 2px;
          border-radius: 999px;
        }
        .companion-map .companion-pin-tip {
          background: #140a22;
          color: #fff;
          border: 1px solid rgba(216, 180, 254, 0.45);
          border-radius: 999px;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
          padding: 3px 8px;
        }
        .companion-map .companion-pin-tip::before { display: none; }
        @media (max-width: 767px) {
          .companion-map .leaflet-bottom.leaflet-right {
            max-width: calc(100% - 12.75rem);
          }
          .companion-map .leaflet-control-attribution {
            max-width: 100%;
            margin: 0 4px 6px 0 !important;
            padding: 2px 6px;
            font-size: 10px;
            line-height: 1.3;
            border-radius: 0.6rem;
          }
        }
        .companion-map .leaflet-control-attribution a { color: #d8b4fe; }
        .companion-map .leaflet-bar a,
        .companion-map .leaflet-bar a:hover {
          background: #140a22;
          color: #fff;
          border-bottom-color: rgba(255,255,255,.12);
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  maxLength,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  placeholder?: string;
}) {
  return (
    <label className="block text-xs text-zinc-400">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-2 py-2 text-sm text-white outline-none"
      />
    </label>
  );
}

function LandmarkCard({
  landmark,
  icon,
  done,
  onToggleDone,
  onNext,
  hasNext,
  onClose,
}: {
  landmark: LandmarkRecord;
  icon: LandmarkIconId;
  done: boolean;
  onToggleDone?: () => void;
  onNext?: () => void;
  hasNext: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const { title, area } = landmarkTitle(landmark.name);
  const link = mapPinHref(landmarkTrackId(landmark.id));

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    if (!link || typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(new URL(link, window.location.origin).toString());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="rounded-2xl border border-violet-300/20 bg-violet-500/10 p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-100">
            <LandmarkMark id={icon} />
            {landmarkLabel(icon)}
          </p>
          <h2 className="mt-1.5 text-base font-semibold leading-5">{title}</h2>
          {area ? <p className="mt-0.5 text-xs text-zinc-400">{area}</p> : null}
        </div>
        <button type="button" onClick={onClose} className="shrink-0 px-1 py-1 text-xs text-zinc-400">
          Close
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {onToggleDone ? (
          <label className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100">
            <input type="checkbox" checked={done} onChange={onToggleDone} className="h-4 w-4 accent-emerald-400" />
            Found
          </label>
        ) : null}
        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="min-h-10 rounded-full border border-violet-300/40 px-3 text-xs font-semibold text-violet-50 disabled:opacity-40"
        >
          Next in category
        </button>
        <button
          type="button"
          onClick={copyLink}
          className="min-h-10 rounded-full border border-white/20 px-3 text-xs font-semibold text-zinc-100"
        >
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-4 text-zinc-500">gtadb.org landmark, CC BY 4.0.</p>
    </article>
  );
}

function SelectionCard({
  selection,
  onClose,
  done = false,
  onToggleDone,
  onNext,
  hasNext = false,
}: {
  selection: Selection;
  onClose: () => void;
  done?: boolean;
  onToggleDone?: () => void;
  onNext?: () => void;
  hasNext?: boolean;
}) {
  if (selection.kind === "landmark") {
    return (
      <LandmarkCard
        landmark={selection.landmark}
        icon={selection.icon}
        done={done}
        onToggleDone={onToggleDone}
        onNext={onNext}
        hasNext={hasNext}
        onClose={onClose}
      />
    );
  }

  const pin = selection.pin;
  if (pin.photo) {
    return (
      <PinPhotoCard
        pin={pin}
        done={done}
        onToggleDone={onToggleDone}
        onClose={onClose}
        onNext={onNext}
        hasNext={hasNext}
      />
    );
  }
  const category = MAP_CATEGORIES.find((item) => item.id === pin.category);
  return (
    <article className="rounded-2xl border border-violet-300/20 bg-violet-500/10 p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.16em] text-violet-200">
            {category?.label}
            {pin.role ? ` · ${pin.role}` : ""}
          </p>
          <h2 className="text-base font-semibold">{pin.title}</h2>
        </div>
        <button type="button" onClick={onClose} className="text-xs text-zinc-400">
          Close
        </button>
      </div>
      {pin.description ? <p className="mt-2 text-xs leading-5 text-zinc-300">{pin.description}</p> : null}
      {onToggleDone ? (
        <button
          type="button"
          aria-pressed={done}
          onClick={onToggleDone}
          className={`mr-3 mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            done ? "bg-emerald-400 text-black" : "border border-white/20 text-zinc-200"
          }`}
        >
          {done ? "✓ Done" : "Mark done"}
        </button>
      ) : null}
      {pin.href ? (
        <Link href={pin.href} className="mt-2 inline-flex text-sm font-semibold text-violet-200 underline">
          Open in the database
        </Link>
      ) : (
        <p className="mt-2 text-[11px] text-zinc-500">No database page for this pin yet.</p>
      )}
    </article>
  );
}

function buildResults(
  search: string,
  pins: CompanionPin[],
  landmarks: LandmarkRecord[],
  landmarkTypes: LandmarkFilterId[]
) {
  const query = search.trim().toLowerCase();
  const pinResults = pins
    .filter((pin) => {
      if (!query) return true;
      return `${pin.title} ${pin.description} ${pin.role ?? ""}`.toLowerCase().includes(query);
    })
    .slice(0, query ? 12 : 8)
    .map((pin) => ({
      key: `pin-${pin.id}`,
      title: pin.title,
      subtitle: MAP_CATEGORIES.find((item) => item.id === pin.category)?.label ?? "Companion",
      x: pin.x,
      y: pin.y,
      selection: { kind: "companion", pin } as Selection,
    }));

  if (query.length < 2) return pinResults;

  const landmarkResults = [];
  for (const landmark of landmarks) {
    const icon = landmarkIconFor(landmark.tags, landmarkTypes);
    if (!icon) continue;
    const { title, area } = landmarkTitle(landmark.name);
    if (!`${title} ${area} ${landmark.name} ${landmarkLabel(icon)}`.toLowerCase().includes(query)) continue;
    landmarkResults.push({
      key: `lm-${landmark.id}`,
      title,
      subtitle: landmarkLabel(icon),
      x: landmark.x,
      y: landmark.y,
      selection: { kind: "landmark", landmark, icon } as Selection,
    });
    if (landmarkResults.length >= 20) break;
  }
  return [...pinResults, ...landmarkResults];
}
