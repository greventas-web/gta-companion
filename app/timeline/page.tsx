import TimelinePage from "../../components/timeline/TimelinePage";
import { pageMetadata } from "@/lib/launch";

export const metadata = pageMetadata(
  "GTA 6 timeline",
  "Unofficial GTA 6 timeline: trailers, launch week, day-one sales, PlayStation's opening figures, and the patches through 1.003.001."
);

export default function Page() {
  return <TimelinePage />;
}