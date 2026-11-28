import { pageMetadata } from "@/lib/launch";
import { withThinRobots } from "@/lib/thin-content";

export const metadata = withThinRobots(pageMetadata(
  "Sign in",
  "Sign in to GTA Companion. Unofficial fan site, not affiliated with Rockstar Games or Take-Two."
));

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
