type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex max-w-full items-center break-words rounded-full border border-pink-400/30 bg-pink-500/15 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-pink-200">
      {children}
    </span>
  );
}
