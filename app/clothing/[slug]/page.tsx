import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import ViewOnMap from "@/components/map/ViewOnMap";
import PageShell from "@/components/PageShell";
import FactNotes from "@/components/simple/FactNotes";
import { ExtraDetail } from "@/components/simple/Extras";
import { extraPages, findExtra } from "@/src/data/launch/expansion";
import SimpleDetail from "@/components/simple/SimpleDetail";
import { clothing } from "@/data/clothing";
import { storeBySlug } from "@/data/stores";
import { staticMapHref } from "@/lib/map/catalog";
import { detailMetadata } from "@/lib/pages";
import { landscapeFitClass } from "@/lib/images/fit";
import { IMAGE_CREDIT } from "@/lib/site";
import { isOfficialImage } from "@/lib/simple/cardImage";
import { shortText } from "@/lib/simple/text";

type Props = { params: Promise<{ slug: string }> };

const items = clothing;

export function generateStaticParams() {
  return [...items.map((item) => ({ slug: item.slug })), ...extraPages("clothing").map((entry) => ({ slug: entry.slug }))];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((entry) => entry.slug === slug);
  if (!item) {
    const extra = findExtra("clothing", slug);
    return extra ? detailMetadata(extra.name, extra.summary || extra.name) : {};
  }
  return detailMetadata(item.name, shortText(item.summary, 2) || item.name);
}

export default async function ClothingDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = items.find((entry) => entry.slug === slug);
  if (!item) {
    const extra = findExtra("clothing", slug);
    if (!extra) notFound();
    return (
      <PageShell>
        <ExtraDetail category="clothing" entry={extra} />
      </PageShell>
    );
  }
  const store = item.storeSlug ? storeBySlug(item.storeSlug) : undefined;
  const gallery = (item.gallery ?? []).filter((shot) => !isOfficialImage(shot.src));
  const map = store ? (store.mapLink?.href ?? staticMapHref("store", store.slug)) : null;
  const related = items.filter((entry) => entry.slug !== item.slug && entry.group === item.group).slice(0, 4);

  return (
    <PageShell>
      <SimpleDetail
        crumbs={[{ label: "Home", href: "/" }, { label: 'Clothing', href: "/clothing" }, { label: item.name }]}
        eyebrow={item.kindLabel}
        title={item.name}
        image={item.image}
        imageAlt={item.imageAlt}
        summary={item.summary}
        facts={[{ label: "Type", value: item.kindLabel }, { label: "For", value: item.appliesTo === "Not published" ? "" : item.appliesTo }, { label: "Edition", value: item.editionRequirement === "none" ? "" : item.editionLabel }, { label: "How to get", value: shortText(item.howToGet, 1) }, { label: "Store", value: store?.name ?? "" }]}
        mapHref={map}
        links={store ? [{ href: `/stores/${store.slug}`, label: store.name }] : undefined}
        related={related.map((entry) => ({
          href: `/clothing/${entry.slug}`,
          title: entry.name,
          image: entry.image,
          small: true,
        }))}
      >
        {map ? null : (store ? <ViewOnMap entityType="store" entitySlug={store.slug} /> : null)}
        {/* Official Rockstar stills are no longer shown (batch 5); only our own shots would render here. */}
        {gallery.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-xl font-black tracking-[-0.02em] text-white">Stills</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {gallery.map((shot) => (
                <figure key={shot.src} className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <div className="relative aspect-video">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className={landscapeFitClass(shot.src)}
                    />
                  </div>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">{IMAGE_CREDIT}</p>
          </section>
        ) : null}
        <FactNotes facts={item.details} />
      </SimpleDetail>
    </PageShell>
  );
}
