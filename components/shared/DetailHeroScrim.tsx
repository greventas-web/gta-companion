/** Tight bottom fade so overlay titles stay readable without dimming the photo. */
export default function DetailHeroScrim() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#07020f] via-[#07020f]/70 to-transparent"
    />
  );
}
