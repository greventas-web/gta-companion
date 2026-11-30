import type { ReactNode } from "react";

import { THIN_ROBOTS } from "@/lib/thin-content";

/** Detail pages in this section are thin: keep the HTML robots tag in line with the X-Robots-Tag header. */
export const metadata = { robots: THIN_ROBOTS };

export default function ThinDetailLayout({ children }: { children: ReactNode }) {
  return children;
}

