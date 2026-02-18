export default function TasteGraph({ profile }) {
  const weights = Object.entries(profile?.genre_weights || profile?.genreWeights || {}).slice(0, 6);

  if (!weights.length) {
    return <p className="text-sm opacity-70">No taste signals yet. Like/dislike titles to train your profile.</p>;
  }

  const max = Math.max(...weights.map(([, val]) => Number(val)));

  return (
    <div className="space-y-3">
      {weights.map(([genre, value]) => (
        <div key={genre}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{genre}</span>
            <span>{Number(value).toFixed(2)}</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-200">
            <div className="h-2 rounded-full bg-ink" style={{ width: `${(Number(value) / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
