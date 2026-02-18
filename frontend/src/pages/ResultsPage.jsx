import ResultCard from '../components/ResultCard';
import SkeletonCard from '../components/SkeletonCard';

export default function ResultsPage({ recommendations, loading, onFeedback, location }) {
  return (
    <section className="mx-auto max-w-6xl space-y-5 px-4 py-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl font-bold">Mood Matches</h2>
        {location && <p className="text-sm opacity-70">Location: {location.country}</p>}
      </div>

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => <SkeletonCard key={idx} />)}
        </div>
      )}

      {!loading && !recommendations.length && (
        <p className="rounded-2xl border bg-white/70 p-6 text-sm">No recommendations yet. Pick a mood and run discovery.</p>
      )}

      {!loading && recommendations.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((item) => (
            <ResultCard key={`${item.tmdbId}-${item.mediaType}`} item={item} onFeedback={onFeedback} />
          ))}
        </div>
      )}
    </section>
  );
}
