import { notFound } from "next/navigation";
import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/PageShell";
import WeaponEntry from "@/components/weapons/WeaponEntry";
import { weapons } from "@/data/weapons";
import { detailMetadata } from "@/lib/pages";
import { breadcrumbJsonLd, weaponJsonLd } from "@/lib/seo";
import { THIN_ROBOTS } from "@/lib/thin-content";
import { isIndexableWeaponSlug } from "@/lib/weapons/depth";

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
  const blurb = `${weapon.name} in GTA 6. ${weapon.description} ${weapon.howToGet || ""} Price, stats, ammo, and where to get this ${weapon.category.toLowerCase()}.`;
  const meta = detailMetadata(`${weapon.name} GTA 6`, blurb, weapon.image, weapon.imageAlt || weapon.name);
  return isIndexableWeaponSlug(weapon.slug) ? meta : { ...meta, robots: THIN_ROBOTS };
}

export default async function WeaponPage({ params }: Props) {
  const { slug } = await params;
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) notFound();

  return (
    <PageShell>
      {isIndexableWeaponSlug(weapon.slug) ? (
        <>
          <JsonLd
            data={weaponJsonLd({
              name: weapon.name,
              path: `/weapons/${weapon.slug}`,
              description: weapon.description,
              image: weapon.image,
            })}
          />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Weapons", path: "/weapons" },
              { name: weapon.name, path: `/weapons/${weapon.slug}` },
            ])}
          />
        </>
      ) : null}
      <WeaponEntry weapon={weapon} />
    </PageShell>
  );
}
