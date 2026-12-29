import { getStaticPins } from "@/lib/map/catalog";
import type { CompanionPin } from "@/lib/map/model";

export function exactPinHref(pinId: string, category?: string) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  params.set("pin", pinId);
  return `/map?${params.toString()}`;
}

export function pinById(pinId: string): CompanionPin | undefined {
  return getStaticPins().find((pin) => pin.id === pinId);
}

export function exactMapHrefForPin(pinId?: string | null) {
  if (!pinId) return null;
  const pin = pinById(pinId);
  return exactPinHref(pinId, pin?.category);
}

export function exactMapHrefForEntity(entityType: string, entitySlug: string) {
  const pin = getStaticPins().find((item) => item.entityType === entityType && item.entitySlug === entitySlug);
  return pin ? exactPinHref(pin.id, pin.category) : null;
}

export function firstMapPinInValue(value: unknown): string | null {
  if (typeof value === "string") {
    const match = value.match(/\/map\?(?:[^"'\\\s]*&)?pin=([^&"'\\\s)]+)/);
    return match ? decodeURIComponent(match[1]) : null;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstMapPinInValue(item);
      if (found) return found;
    }
    return null;
  }
  if (value && typeof value === "object") {
    for (const item of Object.values(value)) {
      const found = firstMapPinInValue(item);
      if (found) return found;
    }
  }
  return null;
}
