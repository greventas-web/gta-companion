import Image from "next/image";

type Props = {
  badge: string;
  title: string;
  description: string;
};

export default function PageHero({
  badge,
  title,
  description,
}: Props) {
  return (
    <section className="relative mb-12 min-h-[240px] overflow-hidden rounded-[28px] border border-white/10 bg-[#08080A] px-6 py-10 sm:min-h-[300px] sm:px-10 sm:py-14">
      <Image src="/images/official/media/screenshots-places-vice-city-vice-city-03.webp" alt="" fill priority sizes="(max-width: 1600px) 100vw, 1600px" className="object-cover object-[center_30%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07020f] via-[#07020f]/75 to-[#07020f]/35" />

      <div className="relative z-10">

        <div className="inline-flex max-w-full break-words rounded-full border border-pink-300/40 bg-pink-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-pink-100">
          {badge}
        </div>

        <h1 className="mt-4 max-w-4xl break-words text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-200">
          {description}
        </p>

      </div>

    </section>
  );
}