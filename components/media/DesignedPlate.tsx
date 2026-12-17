import { Activity, BookOpen, Car, CircleDot, Crosshair, Fish, MapPin, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  activity: Activity,
  collectible: CircleDot,
  guide: BookOpen,
  vehicle: Car,
  weapon: Crosshair,
  animal: Fish,
};

function hash(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 33 + seed.charCodeAt(i)) >>> 0;
  return h;
}

/** Topic icon on a purple-and-green plate. Used when no real still exists. */
export default function DesignedPlate({ title, kind, large = false }: { title: string; kind?: string; large?: boolean }) {
  const n = hash(title || "card");
  const purple = 268 + (n % 28);
  const green = 152 + ((n >> 5) % 24);
  const Icon = (kind && ICONS[kind]) || MapPin;
  return (
    <div
      aria-hidden
      data-designed="1"
      className="absolute inset-0"
      style={{
        background: `linear-gradient(145deg, hsl(${purple} 42% 16%) 0%, #07110d 58%, hsl(${green} 38% 14%) 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: `radial-gradient(circle at ${18 + (n % 50)}% ${22 + ((n >> 3) % 40)}%, rgba(52,211,153,.28), transparent 46%), radial-gradient(circle at ${70 + (n % 20)}% 80%, rgba(192,132,252,.22), transparent 42%)`,
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent" />
      <Icon
        className={`absolute text-emerald-200/80 ${large ? "left-6 top-6" : "left-4 top-4"}`}
        size={large ? 36 : 22}
        strokeWidth={1.75}
      />
    </div>
  );
}
