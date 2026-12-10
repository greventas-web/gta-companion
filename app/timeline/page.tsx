import TimelinePage from "../../components/timeline/TimelinePage";
import { pageMetadata } from "@/lib/launch";

export const metadata = pageMetadata(
  "GTA 6 timeline",
  "Unofficial GTA 6 timeline, newest first: the December 8 update, launch week, day-one sales, and the trailers back to 2023."
);

export default function Page() {
  return <TimelinePage />;
}