import { motion } from 'framer-motion';

export default function ResultCard({ item, onFeedback }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-glow"
    >
      <img
        src={item.posterUrl || 'https://placehold.co/500x750?text=MoodFlix'}
        alt={item.title}
        className="h-72 w-full object-cover"
      />
      <div className="space-y-3 p-4">
        <div>
          <h3 className="font-display text-xl font-bold">{item.title}</h3>
          <p className="text-sm opacity-70">{item.releaseYear || 'N/A'} • {(item.genreNames || []).join(', ')}</p>
        </div>

        <p className="text-sm">{item.explanation}</p>

        <div className="flex flex-wrap gap-2 text-xs">
          {(item.platforms || []).slice(0, 3).map((p) => (
            <span key={`${item.tmdbId}-${p.providerId}`} className="rounded-full bg-ink px-2 py-1 text-white">
              {p.name}
            </span>
          ))}
          {(item.dubbedLanguages || []).slice(0, 2).map((lang) => (
            <span key={`${item.tmdbId}-${lang}`} className="rounded-full bg-mint px-2 py-1">Dub: {lang}</span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <button className="rounded-xl bg-mint px-2 py-2" onClick={() => onFeedback(item, 'like')}>Like</button>
          <button className="rounded-xl bg-peach px-2 py-2" onClick={() => onFeedback(item, 'dislike')}>Dislike</button>
          <button className="rounded-xl bg-sky px-2 py-2" onClick={() => onFeedback(item, 'watchlist_add')}>Watchlist</button>
        </div>
      </div>
    </motion.article>
  );
}
