import "leaflet/dist/leaflet.css";
import "@/components/map/community/atlas.css";
import type { ReactNode } from "react";

export default function MapLayout({ children }: { children: ReactNode }) {
  return children;
}
