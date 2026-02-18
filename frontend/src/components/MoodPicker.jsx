import { motion } from 'framer-motion';
import { moods } from '../utils/moods';

export default function MoodPicker({ selectedMood, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {moods.map((mood, idx) => (
        <motion.button
          key={mood.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.02 }}
          onClick={() => onSelect(mood.label)}
          className={`rounded-2xl border px-4 py-4 text-left transition ${
            selectedMood === mood.label
              ? 'border-ink bg-ink text-white shadow-glow'
              : 'border-white/40 bg-white/60 text-ink hover:bg-white'
          }`}
        >
          <p className="text-xl">{mood.emoji}</p>
          <p className="font-semibold">{mood.label}</p>
          <p className="text-xs opacity-70">{mood.group}</p>
        </motion.button>
      ))}
    </div>
  );
}
