import { notFound } from "next/navigation";
import type { Metadata } from "next";

import PageShell from "@/components/PageShell";
import WeaponEntry from "@/components/weapons/WeaponEntry";
import { weapons } from "@/data/weapons";
import { detailMetadata } from "@/lib/pages";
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
  const meta = detailMetadata(weapon.name, weapon.description);
  return isIndexableWeaponSlug(weapon.slug) ? meta : { ...meta, robots: THIN_ROBOTS };
}

export default async function WeaponPage({ params }: Props) {
  const { slug } = await params;
  const weapon = weapons.find((item) => item.slug === slug);
  if (!weapon) notFound();

  return (
    <PageShell>
      <WeaponEntry weapon={weapon} />
    </PageShell>
  );
}
