export default function SkeletonCard() {
  return (
    <div className="animate-pulseSoft overflow-hidden rounded-3xl border border-white/20 bg-white/40">
      <div className="h-52 bg-zinc-200/70" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-2/3 rounded bg-zinc-200/80" />
        <div className="h-3 w-full rounded bg-zinc-200/80" />
        <div className="h-3 w-4/5 rounded bg-zinc-200/80" />
      </div>
    </div>
  );
}
