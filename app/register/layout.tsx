import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";

export const metadata = withThinRobots(pageMetadata(
  "Create an account",
  "Create a GTA Companion account. Unofficial fan site, not affiliated with Rockstar Games or Take-Two."
));

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
