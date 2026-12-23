import { notFound } from "next/navigation";
import type { Metadata } from "next";

import ViewOnMap from "@/components/map/ViewOnMap";
import PageShell from "@/components/PageShell";
import SimpleDetail from "@/components/simple/SimpleDetail";
import { weapons } from "@/data/weapons";
import { makerLabel, weaponMark } from "@/lib/simple/marks";
import { detailMetadata } from "@/lib/pages";
import { THIN_ROBOTS } from "@/lib/thin-content";
import { isIndexableWeaponSlug, weaponArticle } from "@/lib/weapons/depth";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return weapons.map((weapon) => ({ slug: weapon.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) return {};
  const meta = detailMetadata(weapon.name, weapon.description);
  return isIndexableWeaponSlug(weapon.slug) ? meta : { ...meta, robots: THIN_ROBOTS };
}

export default async function WeaponPage({ params }: Props) {
  const { slug } = await params;
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) notFound();

  const article = weaponArticle(weapon);
  const related = weapons
    .filter((w) => w.slug !== weapon.slug && (w.category === weapon.category || w.manufacturer === weapon.manufacturer))
    .slice(0, 4);

  return (
    <PageShell>
      <SimpleDetail
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Weapons", href: "/weapons" },
          { label: weapon.name },
        ]}
        eyebrow={weapon.category}
        title={weapon.name}
        image={weapon.image}
        imageAlt={weapon.imageAlt}
        heroAspect="video"
        gallery={weapon.gallery.map((src) => ({
          src,
          alt: `${weapon.name} gameplay still`,
          credit: src.startsWith("/images/official/") ? "Image: Rockstar Games" : undefined,
        }))}
        mark={weaponMark(weapon.category, weapon.type)}
        markLabel={weapon.name}
        price={weapon.price}
        summary={weapon.description}
        facts={[
          { label: "Maker", value: makerLabel(weapon.manufacturer) },
          { label: "Ammo", value: weapon.caliber ?? weapon.ammunition },
          { label: "Magazine", value: weapon.magazine ? `${weapon.magazine} rounds` : "" },
          { label: "Fire mode", value: weapon.fireMode ?? "" },
        ]}
        bars={
          weapon.stats
            ? [
                { label: "Damage", value: weapon.stats.damage },
                { label: "Accuracy", value: weapon.stats.accuracy },
                { label: "Handling", value: weapon.stats.handling },
                { label: "Range", value: weapon.stats.range },
              ]
            : undefined
        }
        links={[
          ...(weapon.getLinks ?? []),
          ...related.map((item) => ({ href: `/weapons/${item.slug}`, label: item.name })),
        ]}
      >
        <ViewOnMap entityType="weapon" entitySlug={weapon.slug} />
        {article ? (
          <div className="mt-8 max-w-3xl">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 leading-8 text-zinc-200">
                {paragraph}
              </p>
            ))}
            <div className="mt-6 grid gap-3">
              {article.faqs.map((item) => (
                <details key={item.question} className="rounded-[20px] border border-white/10 bg-white/[0.03] px-5 py-4">
                  <summary className="cursor-pointer font-black text-white">{item.question}</summary>
                  <p className="mt-3 leading-7 text-zinc-200">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ) : null}
      </SimpleDetail>
    </PageShell>
  );
}
