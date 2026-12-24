import Image from "next/image";
import Link from "next/link";

import AdSlot from "@/components/ads/AdSlot";
import Breadcrumb from "@/components/Breadcrumb";
import { faqPageJsonLd } from "@/components/intent/FaqSection";
import JsonLd from "@/components/JsonLd";
import ShotGallery from "@/components/media/ShotGallery";
import ViewOnMap from "@/components/map/ViewOnMap";
import { mapPinHref } from "@/components/map/MapPinLink";
import Silhouette from "@/components/simple/Silhouette";
import DetailHeroScrim from "@/components/shared/DetailHeroScrim";
import StatBar from "@/components/shared/StatBar";
import { vehicles } from "@/data/vehicles";
import { makerLabel, vehicleMark } from "@/lib/simple/marks";
import { shotsFor, type VehicleShot } from "@/lib/vehicles/photos";
import type { Vehicle } from "@/types/vehicle";

type SpecRow =
  | { kind: "text"; label: string; value: string }
  | { kind: "stat"; label: string; value?: number };

function textRow(label: string, value: string | undefined, always = false): SpecRow | null {
  const shown = value?.trim();
  if (!shown && !always) return null;
  return { kind: "text", label, value: shown || "Unknown" };
}

function statRow(label: string, value: number | undefined, always = false): SpecRow | null {
  if (typeof value !== "number" && !always) return null;
  return { kind: "stat", label, value };
}

function rowsFor(vehicle: Vehicle): SpecRow[] {
  const maker = makerLabel(vehicle.manufacturer) || "Unknown";
  return [
    textRow("Class", vehicle.category, true),
    textRow("Manufacturer", maker, true),
    textRow("Standout set", vehicle.standoutSet),
    textRow("Era", vehicle.era),
    textRow("Top speed", vehicle.topSpeed, true),
    statRow("Speed", vehicle.stats?.speed, true),
    statRow("Acceleration", vehicle.stats?.acceleration, true),
    statRow("Asphalt handling", vehicle.stats?.handling, Boolean(vehicle.stats?.handling)),
    statRow("Off-road handling", vehicle.stats?.offRoadHandling, Boolean(vehicle.stats?.offRoadHandling)),
    statRow("Strength", vehicle.stats?.strength, Boolean(vehicle.stats?.strength)),
    textRow("Road rating", vehicle.roadRating),
    textRow("Off-road rating", vehicle.offRoadRating),
    textRow("Price", vehicle.price, true),
    textRow("Sell value", vehicle.sellValue, true),
    textRow("Register cost", vehicle.registerCost, true),
    textRow("Seats", vehicle.seats ? String(vehicle.seats) : undefined, true),
    textRow("Storage", vehicle.storage ? String(vehicle.storage) : undefined),
    textRow("Drivetrain", vehicle.drivetrain, true),
    textRow("Gears", vehicle.gears),
    textRow("Mass", vehicle.mass),
    textRow("Security", vehicle.security),
    textRow("Tracker", vehicle.tracker),
    textRow("Real-life likeness", vehicle.realLifeBasis),
  ].filter((item): item is SpecRow => Boolean(item));
}

function similar(vehicle: Vehicle) {
  const named = (vehicle.relatedVehicles ?? [])
    .map((slug) => vehicles.find((item) => item.slug === slug))
    .filter((item): item is Vehicle => Boolean(item));
  const rest = vehicles.filter(
    (item) =>
      item.status === "Confirmed" &&
      item.slug !== vehicle.slug &&
      item.category === vehicle.category &&
      !named.some((picked) => picked.slug === item.slug),
  );
  return [...named, ...rest].slice(0, 4);
}

export default function VehicleEntry({ vehicle }: { vehicle: Vehicle }) {
  const shots = shotsFor(vehicle.slug);
  const hero = shots[0];
  const portrait = Boolean(hero?.src.includes("-4x5-"));
  const confirmed = vehicle.status === "Confirmed";
  const maker = makerLabel(vehicle.manufacturer);
  const mark = vehicleMark(vehicle.category, vehicle.slug);
  const paragraphs = vehicle.paragraphs ?? [];
  const lead = confirmed
    ? paragraphs[0] || vehicle.description
    : shots.length
      ? `${vehicle.name} is in the official trailers. It is not a confirmed car on this list, and no performance figures are published for it.`
      : "Not seen in GTA 6 yet. This name is from an earlier Grand Theft Auto game, and no performance figures are published for it here.";
  const more = confirmed ? paragraphs.slice(1) : [];
  const places = vehicle.locations ?? [];
  const steps = vehicle.howToGetSteps ?? [];
  const faqs =
    vehicle.faqs ??
    (confirmed
      ? [
          {
            question: `Where can you find the ${vehicle.name}?`,
            answer: vehicle.whereToFind || "No confirmed spawn is listed yet.",
          },
        ]
      : []);

  return (
    <article className="mx-auto max-w-[1400px]">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Vehicles", href: "/vehicles" }, { label: vehicle.name }]} />

      <header className="relative mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A]">
        <div className={portrait ? "relative w-full" : "relative aspect-video min-h-[240px] w-full sm:min-h-[380px]"}>
          {hero && portrait ? (
            <Image
              src={hero.src}
              alt={hero.alt}
              width={1280}
              height={1600}
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="h-auto w-full"
            />
          ) : hero ? (
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-center"
            />
          ) : (
            <Silhouette mark={mark} label={vehicle.name} />
          )}
          <DetailHeroScrim />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-pink-200 drop-shadow-[0_2px_8px_rgba(0,0,0,.85)]">
              {[vehicle.category, vehicle.standoutSet].filter(Boolean).join(" · ")}
            </p>
            <h1 className="mt-2 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.9)] sm:text-6xl">
              {vehicle.name}
            </h1>
            {maker ? <p className="mt-3 text-sm font-bold text-zinc-200">{maker}</p> : null}
          </div>
        </div>
        <p className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 sm:px-8">
          {hero?.credit ?? (hero ? "Gameplay still" : "Needs a photo-mode shot")}
          {vehicle.updated ? ` · Updated ${vehicle.updated}` : ""}
        </p>
      </header>

      <p className="mt-6 max-w-3xl text-lg font-medium leading-8 text-zinc-100">{lead}</p>
      {more.map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="mt-4 max-w-3xl text-base leading-8 text-zinc-200">
          {paragraph}
        </p>
      ))}

      {vehicle.short ? (
        <section className="mt-10" aria-label={`Our short of the ${vehicle.name}`}>
          <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Watch our short</h2>
          <figure className="mt-4 max-w-sm overflow-hidden rounded-[28px] border border-white/10 bg-black">
            <iframe
              className="aspect-[9/16] w-full"
              src={`https://www.youtube-nocookie.com/embed/${vehicle.short.id}`}
              title={vehicle.short.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
            <figcaption className="px-4 py-3 text-sm font-semibold text-zinc-400">
              Our own gameplay.{" "}
              <a
                href={`https://www.youtube.com/shorts/${vehicle.short.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-200 underline underline-offset-4"
              >
                Watch on YouTube
              </a>
            </figcaption>
          </figure>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Stats</h2>
        <div className="mt-4 overflow-hidden rounded-[24px] border border-white/10">
          <table className="w-full text-left text-sm">
            <tbody>
              {rowsFor(vehicle).map((item) => (
                <tr key={item.label} className="border-t border-white/10 first:border-t-0">
                  <th className="w-[46%] bg-white/[0.03] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-400 sm:w-[34%]">
                    {item.label}
                  </th>
                  <td className="px-4 py-3 font-semibold text-white">
                    {item.kind === "stat" ? <StatBar label={item.label} value={item.value} /> : item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Locations</h2>
        {places.length > 0 ? (
          <ul className="mt-4 grid gap-3">
            {places.map((place) => (
              <li key={place.name} className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-lg font-black text-white">{place.name}</h3>
                <p className="mt-2 leading-7 text-zinc-200">{place.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {place.href ? (
                    <Link
                      href={place.href}
                      className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 text-sm font-bold text-white"
                    >
                      Open the area
                    </Link>
                  ) : null}
                  <Link
                    href="/map"
                    className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-bold text-zinc-100"
                  >
                    Open the map
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 leading-7 text-zinc-200">
            {vehicle.whereToFind || "No confirmed spawn is listed yet."}
          </p>
        )}
        {(vehicle.mapPins ?? []).length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {(vehicle.mapPins ?? []).map((link) => {
              const href = mapPinHref(link.pin);
              if (!href) return null;
              return (
                <Link
                  key={link.pin}
                  href={href}
                  className="inline-flex items-center rounded-full border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/25"
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        ) : null}
        <ViewOnMap entityType="vehicle" entitySlug={vehicle.slug} />
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">How to get it</h2>
        {steps.length > 0 ? (
          <ol className="mt-4 grid gap-3">
            {steps.map((step, index) => (
              <li key={step.slice(0, 40)} className="flex gap-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-sm font-black text-pink-100">
                  {index + 1}
                </span>
                <p className="leading-7 text-zinc-100">{step}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 rounded-[20px] border border-white/10 bg-white/[0.03] p-5 leading-7 text-zinc-200">
            {confirmed ? "No separate pickup steps are confirmed beyond the location above." : "Not available in GTA 6."}
          </p>
        )}
      </section>

      {faqs.length > 0 ? (
        <section className="mt-10">
          {vehicle.faqs && vehicle.faqs.length >= 2 ? <JsonLd data={faqPageJsonLd(vehicle.faqs)} /> : null}
          <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Questions</h2>
          <div className="mt-4 grid gap-3">
            {faqs.map((item) => (
              <details key={item.question} className="rounded-[20px] border border-white/10 bg-white/[0.03] px-5 py-4">
                <summary className="cursor-pointer text-base font-black text-white">{item.question}</summary>
                <p className="mt-3 leading-7 text-zinc-200">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      <ShotGallery shots={shots.slice(1)} heading="More frames" />

      <Similar vehicles={similar(vehicle)} />

      <AdSlot name="detail" />
    </article>
  );
}

function Similar({ vehicles: items }: { vehicles: Vehicle[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xs font-black uppercase tracking-[0.18em] text-pink-200">Similar vehicles</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const shot: VehicleShot | undefined = shotsFor(item.slug)[0];
          return (
            <li key={item.slug}>
              <Link
                href={`/vehicles/${item.slug}`}
                className="group block overflow-hidden rounded-[20px] border border-white/10 bg-[#08080A] transition hover:-translate-y-0.5 hover:border-pink-400/40"
              >
                <div className="relative aspect-video">
                  {shot ? (
                    <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 100vw, 320px" className="object-cover object-center transition duration-500 group-hover:scale-105" />
                  ) : (
                    <Silhouette mark={vehicleMark(item.category, item.slug)} />
                  )}
                </div>
                <p className="px-4 py-3 font-black text-white">{item.name}</p>
                <p className="px-4 pb-4 text-sm font-semibold text-pink-200">{item.category}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
