"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { CircleMarker, Map as LeafletMap } from "leaflet";
import * as L from "leaflet";
import { keyPointMarkerSvg, pinMarkerSvg } from "@/components/map/community/category-icons";
import {
  landmarkIconFor,
  landmarkIconSvg,
  landmarkLabel,
  landmarkTrackId,
  LANDMARK_MARKER_PX,
  type LandmarkIconId,
} from "@/components/map/community/landmark-icons";
import AtlasPopup, { type AtlasSelection } from "@/components/map/community/AtlasPopup";
import AtlasSidebar from "@/components/map/community/AtlasSidebar";
import { isKeyPointId } from "@/src/data/map/key-points";
import { expandLayerPins, type RawLayerData } from "@/lib/map/layers";
import { withCatalogArt } from "@/lib/map/pin-art";
import { mountPinCanvas, type CanvasPin } from "@/lib/map/pin-canvas";
import { createSpriteStore } from "@/lib/map/pin-sprites";
import { createYanisTileLayer } from "@/lib/map/tiles";
import {
  categoryById,
  categoryHasDetailPages,
  LANDMARK_FILTERS,
  landmarkTitle,
  MAP_CATEGORIES,
  MAP_OCEAN,
  MAP_POSTER_EAST,
  MAP_TILE_LAYER_BOUNDS,
  MAP_TILE_MAX_BOUNDS,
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

type Selection = AtlasSelection;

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

/** Marker size on the canvas. Tap-friendly on a phone without covering the island. */
const CORE_PIN_PX = 36;
const LAYER_PIN_PX = 34;
const KEY_PIN_PX = 38;

/**
 * Land frame used on first load. Tight enough that Leonida fills most of the
 * viewport, while still keeping the Keys, Kalaga, Gellhorn and Ocean Beach in view.
 */
const MAP_LAND_FRAME = {
  south: -7900,
  west: -7600,
  north: 7600,
  east: 3200,
} as const;

/** Frame Leonida so the landmass fills about 85% of the map, without clipping coasts. */
function frameLeonida(map: LeafletMap, sidebarOpen: boolean, animate: boolean) {
  const size = map.getSize();
  if (size.x < 40 || size.y < 40) return;
  const desktop = size.x >= 768;
  const left = desktop && sidebarOpen ? 352 : 18;
  const right = desktop ? 62 : 18;
  const top = desktop ? 36 : 78;
  const bottom = desktop ? 40 : 36;
  const landH = MAP_LAND_FRAME.north - MAP_LAND_FRAME.south;
  const landW = MAP_LAND_FRAME.east - MAP_LAND_FRAME.west;
  const targetH = size.y * (desktop ? 0.82 : 0.8);
  const targetW = (size.x - left - right) * (desktop ? 0.94 : 0.88);
  const zoomH = Math.log2((targetH * 32) / landH);
  const zoomW = Math.log2((targetW * 32) / landW);
  const zoom = Math.min(Math.max(Math.min(zoomH, zoomW), 0.35), map.getMaxZoom(), 3.2);
  const centerLat = (MAP_LAND_FRAME.south + MAP_LAND_FRAME.north) / 2;
  const centerLng = (MAP_LAND_FRAME.west + MAP_LAND_FRAME.east) / 2;
  const projected = map.project([centerLat, centerLng], zoom);
  const shifted = projected.subtract(L.point((left - right) / 2, (top - bottom) / 2));
  map.setView(map.unproject(shifted, zoom), zoom, { animate });
}

function spriteSource(key: string, done: boolean) {
  if (key.startsWith("lm:")) {
    return { svg: landmarkIconSvg(key.slice(3) as LandmarkIconId, done), size: LANDMARK_MARKER_PX };
  }
  if (key === "key") {
    return { svg: keyPointMarkerSvg(done, KEY_PIN_PX), size: KEY_PIN_PX };
  }
  if (key.startsWith("core:")) {
    return { svg: pinMarkerSvg(key.slice(5) as MapCategoryId, done, CORE_PIN_PX), size: CORE_PIN_PX };
  }
  if (key.startsWith("layer:")) {
    return { svg: pinMarkerSvg(key.slice(6) as MapCategoryId, done, LAYER_PIN_PX), size: LAYER_PIN_PX };
  }
  return null;
}

/** Move the point clear of the open desktop sidebar, and above the mobile pin card. */
function focusMap(map: LeafletMap, x: number, y: number, zoomIn: boolean, sidebarOpen: boolean) {
  const size = map.getSize();
  const mobile = size.x < 768;
  const zoom = zoomIn ? Math.max(map.getZoom(), 4) : map.getZoom();
  const projected = map.project([y, x], zoom);
  const shiftX = !mobile && sidebarOpen ? Math.min(166, size.x * 0.14) : 0;
  const shiftY = mobile ? size.y * 0.16 : 28;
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
  const shellRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const sheetOpenRef = useRef(true);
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
  // Open on the curated Key Points set so the island stays readable.
  const [enabled, setEnabled] = useState<MapCategoryId[]>([]);
  const [keyPointsOn, setKeyPointsOn] = useState(true);
  const [landmarkTypes, setLandmarkTypes] = useState<LandmarkFilterId[]>([]);
  const [sidebarTab, setSidebarTab] = useState<"all" | "keypoints" | "tracked">("all");
  const [nightMode, setNightMode] = useState(false);
  const [search, setSearch] = useState("");
  const [hideFound, setHideFound] = useState(false);
  const [picked, setPicked] = useState<Selection | null>(null);
  const [dismissedFocus, setDismissedFocus] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(min-width: 768px)").matches;
  });
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    sheetOpenRef.current = sheetOpen;
  }, [sheetOpen]);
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
        : focusSlug
          ? catalog.filter((pin) => pin.entitySlug === focusSlug || pin.id === focusSlug)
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
        if (!cancel) setLayerPins(expandLayerPins(data).map(withCatalogArt));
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
        [MAP_TILE_MAX_BOUNDS.south, MAP_TILE_MAX_BOUNDS.west],
        [MAP_TILE_MAX_BOUNDS.north, MAP_TILE_MAX_BOUNDS.east]
      ),
      maxBoundsViscosity: 1,
      zoomControl: false,
      attributionControl: true,
      touchZoom: true,
      dragging: true,
      zoomSnap: 0.25,
      wheelPxPerZoomLevel: 70,
    });
    createYanisTileLayer(`${tileBaseUrl()}/{z}/{z},{y},{x}.jpg`, {
      className: "companion-tiles",
      opacity: 1,
      tileSize: 256,
      minZoom: 0,
      maxZoom: Math.max(6, nativeZoom),
      maxNativeZoom: nativeZoom,
      noWrap: true,
      bounds: L.latLngBounds(
        [MAP_TILE_LAYER_BOUNDS.south, MAP_TILE_LAYER_BOUNDS.west],
        [MAP_TILE_LAYER_BOUNDS.north, MAP_TILE_LAYER_BOUNDS.east]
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
        const mobile = map.getSize().x < 768;
        if (mobile) setSheetOpen(false);
        const sidebarOpen = mobile ? false : sheetOpenRef.current;
        if (group === "landmark") {
          const landmark = landmarksRef.current.find((item) => item.id === id);
          if (!landmark) return;
          const icon = landmarkIconFor(landmark.tags, landmarkTypesRef.current) ?? "place";
          setPicked({ kind: "landmark", landmark, icon });
          focusMap(map, landmark.x, landmark.y, false, sidebarOpen);
          return;
        }
        const pin = catalogRef.current.get(id);
        if (!pin) return;
        setPicked({ kind: "companion", pin });
        focusMap(map, pin.x, pin.y, false, sidebarOpen);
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
    const framePins = () => {
      const desktop = map.getSize().x >= 768;
      frameLeonida(map, desktop && sheetOpenRef.current, false);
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
    let visible = catalog.filter(
      (pin) => enabledSet.has(pin.category) || (keyPointsOn && isKeyPointId(pin.id))
    );
    if (hideFound) visible = visible.filter((pin) => !tracked.has(pinTrackId(pin)));
    if (!nearMeOn || !center) return visible;
    return visible.filter(
      (pin) =>
        !tracked.has(pinTrackId(pin)) &&
        Math.hypot(pin.x - center.x, pin.y - center.y) <= NEAR_ME_RADIUS_M
    );
  }, [catalog, center, enabledSet, hideFound, keyPointsOn, nearMeOn, tracked]);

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
      const keyPoint = keyPointsOn && isKeyPointId(pin.id);
      const layer = categoryById(pin.category)?.layer ?? false;
      out.push({
        id: pin.id,
        group: keyPoint ? "core" : layer ? "layer" : "core",
        x: pin.x,
        y: pin.y,
        sprite: keyPoint ? "key" : `${layer ? "layer" : "core"}:${pin.category}`,
        done,
        title: done ? `${pin.title} · done` : pin.title,
        label: keyPoint,
        // Opening starter pins stay individual icons. Denser layers cluster when they overlap.
        cluster:
          !keyPoint &&
          pin.category !== "gun-stores" &&
          pin.category !== "standouts" &&
          pin.category !== "banks",
      });
    }
    return out;
  }, [companionPins, hideFound, keyPointsOn, landmarkTypes, landmarks, tracked]);

  useEffect(() => {
    pinCanvas.current?.set(canvasPins);
  }, [canvasPins, ready]);

  useEffect(() => {
    const id =
      selected?.kind === "companion" ? selected.pin.id : selected?.kind === "landmark" ? selected.landmark.id : null;
    pinCanvas.current?.setSelected(id);
  }, [ready, selected]);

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
      (!(enabledSet.has(selected.pin.category) || (keyPointsOn && isKeyPointId(selected.pin.id))) ||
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
  }, [enabledSet, hideFound, keyPointsOn, ready, selected, suggesting, tracked]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const matches = focusPin
      ? catalog.filter((pin) => pin.id === focusPin)
      : focusEntity && focusSlug
        ? catalog.filter((pin) => pin.entityType === focusEntity && pin.entitySlug === focusSlug)
        : focusSlug
          ? catalog.filter((pin) => pin.entitySlug === focusSlug || pin.id === focusSlug)
          : [];
    if (matches.length === 0) return;
    if (matches.length === 1) {
      focusMap(
        map,
        matches[0].x,
        matches[0].y,
        true,
        map.getSize().x >= 768 && sheetOpenRef.current
      );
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
    focusMap(map, landmark.x, landmark.y, true, map.getSize().x >= 768 && sheetOpenRef.current);
  }, [focusPin, landmarks, ready]);

  const results = useMemo(
    () =>
      buildResults(
        search,
        catalog,
        landmarks,
        search.trim() ? LANDMARK_FILTERS.map((item) => item.id) : landmarkTypes
      ),
    [catalog, landmarkTypes, landmarks, search]
  );

  function openSelection(x: number, y: number, selection: Selection) {
    if (selection.kind === "companion" && !enabled.includes(selection.pin.category) && !isKeyPointId(selection.pin.id)) {
      const categoryId = selection.pin.category;
      setEnabled((current) => (current.includes(categoryId) ? current : [...current, categoryId]));
    }
    if (selection.kind === "companion" && isKeyPointId(selection.pin.id)) {
      setKeyPointsOn(true);
    }
    if (selection.kind === "landmark" && selection.icon !== "place") {
      const typeId = selection.icon;
      setLandmarkTypes((current) => (current.includes(typeId) ? current : [...current, typeId]));
    }
    const map = mapRef.current;
    const mobile = map ? map.getSize().x < 768 : false;
    if (mobile) setSheetOpen(false);
    if (map) focusMap(map, x, y, true, mobile ? false : sheetOpen);
    setPicked(selection);
    setDismissedFocus(false);
    setSearch("");
  }

  function toggleCategory(id: MapCategoryId) {
    setEnabled((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function showAllCategories() {
    setKeyPointsOn(true);
    setEnabled(MAP_CATEGORIES.map((item) => item.id));
    setLandmarkTypes(LANDMARK_FILTERS.map((item) => item.id));
  }

  function clearMap() {
    setKeyPointsOn(false);
    setEnabled([]);
    setLandmarkTypes([]);
    setPicked(null);
    setDismissedFocus(true);
  }

  function toggleLandmarks() {
    setLandmarkTypes((current) =>
      current.length === LANDMARK_FILTERS.length ? [] : LANDMARK_FILTERS.map((item) => item.id)
    );
  }

  function resetView() {
    const map = mapRef.current;
    if (!map) return;
    const desktop = map.getSize().x >= 768;
    frameLeonida(map, desktop && sheetOpen, true);
  }

  function markCategory(id: MapCategoryId, found: boolean) {
    for (const pin of catalog) {
      if (pin.category !== id) continue;
      const trackId = pinTrackId(pin);
      if (tracked.has(trackId) !== found) toggleTracked(trackId);
    }
  }

  function selectionPool(selection: Selection): Selection[] {
    if (selection.kind === "companion") {
      return catalog
        .filter((pin) => pin.category === selection.pin.category)
        .sort((a, b) => a.title.localeCompare(b.title))
        .map((pin) => ({ kind: "companion", pin }) as Selection);
    }
    const all = LANDMARK_FILTERS.map((entry) => entry.id);
    return landmarks
      .filter((item) => landmarkIconFor(item.tags, all) === selection.icon)
      .sort((a, b) => landmarkTitle(a.name).title.localeCompare(landmarkTitle(b.name).title))
      .map((landmark) => ({ kind: "landmark", landmark, icon: selection.icon }) as Selection);
  }

  function stepSelection(selection: Selection, direction: 1 | -1) {
    const pool = selectionPool(selection);
    if (pool.length === 0) return;
    const currentId = selection.kind === "companion" ? selection.pin.id : selection.landmark.id;
    const index = pool.findIndex((item) =>
      item.kind === "companion" ? item.pin.id === currentId : item.landmark.id === currentId
    );
    const next = pool[(index + direction + pool.length) % pool.length];
    if (next.kind === "companion") openSelection(next.pin.x, next.pin.y, next);
    else openSelection(next.landmark.x, next.landmark.y, next);
  }

  function toggleFullscreen() {
    const node = shellRef.current;
    if (!node) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    void node.requestFullscreen?.();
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
    return { totals, shown, shownFound };
  }, [catalog, enabledSet, tracked]);

  const landmarksOn = landmarkTypes.length === LANDMARK_FILTERS.length;

  const selectionItems = selected ? selectionPool(selected) : [];
  const selectionIndex = selected
    ? selectionItems.findIndex((item) =>
        selected.kind === "companion"
          ? item.kind === "companion" && item.pin.id === selected.pin.id
          : item.kind === "landmark" && item.landmark.id === selected.landmark.id
      ) + 1
    : 0;

  return (
    <div
      ref={shellRef}
      className={`companion-map relative isolate z-0 h-full w-full overflow-hidden bg-[#2c66a5] ${selected && !suggesting ? "has-pin-card" : ""} ${nightMode ? "is-night" : ""}`}
    >
      <div ref={frameRef} className="absolute inset-0" aria-label="Leonida map" role="application" />

      <div
        className={`pointer-events-none absolute top-3 z-[1100] flex items-start gap-2 ${
          sheetOpen ? "left-3 right-[4.25rem] md:left-[352px] md:right-16" : "left-3 right-[4.25rem] md:left-14 md:right-16"
        }`}
      >
        <label className="pointer-events-auto relative min-w-0 flex-1 md:max-w-md">
          <span className="sr-only">Search unique weapons, safes, cars</span>
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search unique weapons, safes, cars..."
            className="w-full rounded-full border border-pink-400/30 bg-[#120816]/95 px-4 py-3 text-sm text-white shadow-lg outline-none placeholder:text-zinc-500"
          />
        </label>
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="pointer-events-auto shrink-0 rounded-full border border-pink-400/35 bg-[#120816]/95 px-4 py-3 text-sm font-semibold text-white shadow-lg md:hidden"
        >
          Filters
        </button>
      </div>
      {searchOpen && search.trim() ? (
        <div
          className={`absolute top-[4.25rem] z-[1110] max-h-[40vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#120816]/97 p-2 shadow-2xl ${
            sheetOpen ? "left-3 right-[4.25rem] md:left-[352px] md:right-auto md:w-[28rem]" : "left-3 right-[4.25rem] md:left-14 md:right-auto md:w-[28rem]"
          }`}
        >
          {results.map((result) => (
            <button
              key={result.key}
              type="button"
              onClick={() => {
                openSelection(result.x, result.y, result.selection);
                setSearchOpen(false);
              }}
              className="block w-full rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
            >
              <span className="block truncate text-sm font-medium">{result.title}</span>
              <span className="block truncate text-[11px] text-zinc-400">{result.subtitle}</span>
            </button>
          ))}
          {results.length === 0 ? <p className="px-3 py-2 text-xs text-zinc-500">Nothing matches that search.</p> : null}
        </div>
      ) : null}
      {sheetOpen ? null : (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="absolute left-3 top-3 z-[1100] hidden rounded-full border border-pink-400/35 bg-[#120816]/95 px-4 py-2.5 text-sm font-semibold text-white shadow-lg md:inline-flex"
        >
          Filters
        </button>
      )}
      <AtlasSidebar
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        asideRef={asideRef}
        tab={sidebarTab}
        onTab={setSidebarTab}
        catalog={catalog}
        landmarks={landmarks}
        totals={checklist.totals}
        layersLoading={layerPins.length === 0}
        landmarksReady={landmarksReady}
        enabled={(id) => enabledSet.has(id)}
        onToggle={toggleCategory}
        onShowAll={showAllCategories}
        onHideAll={clearMap}
        hideFound={hideFound}
        onHideFound={setHideFound}
        keyPointsOn={keyPointsOn}
        onToggleKeyPoints={() => setKeyPointsOn((value) => !value)}
        landmarksOn={landmarksOn}
        onToggleLandmarks={toggleLandmarks}
        tracked={tracked}
        pinTrackId={pinTrackId}
        onPickPin={(pin) => openSelection(pin.x, pin.y, { kind: "companion", pin })}
        onPickLandmark={(landmark, icon) => openSelection(landmark.x, landmark.y, { kind: "landmark", landmark, icon })}
        onTogglePin={(pin) => toggleTracked(pinTrackId(pin))}
        onToggleLandmark={(landmark) => toggleTracked(landmarkTrackId(landmark.id))}
        onMarkCategory={markCategory}
      >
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
      </AtlasSidebar>
      <div className="absolute right-3 top-3 z-[1100] flex flex-col overflow-hidden rounded-2xl border border-pink-400/35 bg-[#120816]/95 shadow-lg">
        <button
          type="button"
          aria-label="Fullscreen"
          onClick={toggleFullscreen}
          className="grid h-11 w-11 place-items-center text-sm font-semibold text-white"
        >
          ⛶
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => mapRef.current?.zoomIn()}
          className="grid h-11 w-11 place-items-center border-t border-white/10 text-lg font-semibold text-white"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => mapRef.current?.zoomOut()}
          className="grid h-11 w-11 place-items-center border-t border-white/10 text-lg font-semibold text-white"
        >
          −
        </button>
        <button
          type="button"
          aria-label="Reset view"
          onClick={resetView}
          className="grid h-11 w-11 place-items-center border-t border-white/10 text-[10px] font-semibold uppercase tracking-wide text-pink-100"
        >
          Reset
        </button>
        <button
          type="button"
          aria-label="Map style"
          aria-pressed={nightMode}
          onClick={() => setNightMode((value) => !value)}
          className="grid h-11 w-11 place-items-center border-t border-white/10 text-[10px] font-semibold uppercase tracking-wide text-pink-100"
        >
          {nightMode ? "Night" : "Day"}
        </button>
      </div>
      {selected && !suggesting ? (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[1120] md:inset-x-auto md:bottom-auto md:right-16 md:top-16 md:w-[22rem]">
          <div className="pointer-events-auto max-h-[min(52dvh,calc(100dvh-8.5rem))] overflow-y-auto overscroll-contain md:max-h-[calc(100%-8rem)]">
            <AtlasPopup
              selection={selected}
              done={
                selected.kind === "companion"
                  ? tracked.has(pinTrackId(selected.pin))
                  : tracked.has(landmarkTrackId(selected.landmark.id))
              }
              index={selectionIndex}
              total={selectionItems.length}
              onToggleDone={() =>
                toggleTracked(
                  selected.kind === "companion"
                    ? pinTrackId(selected.pin)
                    : landmarkTrackId(selected.landmark.id)
                )
              }
              onPrev={() => stepSelection(selected, -1)}
              onNext={() => stepSelection(selected, 1)}
              onClose={() => {
                setPicked(null);
                setDismissedFocus(true);
              }}
            />
          </div>
        </div>
      ) : null}

      <style>{`
        .companion-map .leaflet-container {
          height: 100%;
          width: 100%;
          background: #2c66a5;
          font: inherit;
        }
        .companion-map .leaflet-tile-pane,
        .companion-map .leaflet-tile-container,
        .companion-map .companion-tiles,
        .companion-map .leaflet-tile {
          opacity: 1;
          mix-blend-mode: normal;
        }
        .companion-map .leaflet-control-attribution {
          max-width: min(100% - 1rem, 28rem);
          white-space: normal;
          background: rgba(8, 6, 16, 0.82);
          color: #d4d4d8;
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
            max-width: calc(100% - 5.5rem);
            margin-bottom: 0.25rem;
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
        @media (max-width: 767px) {
          .companion-map.has-pin-card .leaflet-bottom.leaflet-right {
            margin-bottom: min(56vh, 22rem);
          }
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

function buildResults(
  search: string,
  pins: CompanionPin[],
  landmarks: LandmarkRecord[],
  landmarkTypes: LandmarkFilterId[]
) {
  const query = search.trim().toLowerCase();
  const pinResults = pins
    .map((pin) => {
      if (!query) return { pin, score: 0 };
      const title = pin.title.toLowerCase();
      const haystack = `${pin.title} ${pin.description} ${pin.role ?? ""}`.toLowerCase();
      if (!haystack.includes(query)) return null;
      const score = title === query ? 3 : title.startsWith(query) ? 2 : title.includes(query) ? 1 : 0;
      return { pin, score };
    })
    .filter((row): row is { pin: CompanionPin; score: number } => Boolean(row))
    .sort((a, b) => b.score - a.score || a.pin.title.localeCompare(b.pin.title))
    .slice(0, query ? 20 : 8)
    .map(({ pin }) => ({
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
