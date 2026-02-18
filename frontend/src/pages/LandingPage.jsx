import MoodPicker from '../components/MoodPicker';
import PreferencesForm from '../components/PreferencesForm';

export default function LandingPage({ selectedMood, setSelectedMood, preferences, setPreferences, onRecommend, loading }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div className="rounded-3xl border border-white/30 bg-gradient-to-r from-peach/40 via-mint/40 to-sky/40 p-8 shadow-glow">
        <p className="text-sm uppercase tracking-wide">MoodFlix</p>
        <h2 className="mt-2 font-display text-4xl font-bold">What should we watch today?</h2>
        <p className="mt-3 max-w-2xl text-zinc-700 dark:text-zinc-200">
          Convert your mood into a perfect movie, show, anime, documentary, or web series recommendation.
        </p>
      </div>

      <div className="grid gap-4">
        <h3 className="font-display text-2xl font-semibold">Pick your mood</h3>
        <MoodPicker selectedMood={selectedMood} onSelect={setSelectedMood} />
      </div>

      <div className="grid gap-4">
        <h3 className="font-display text-2xl font-semibold">Set preferences</h3>
        <PreferencesForm value={preferences} onChange={setPreferences} />
      </div>

      <button
        className="w-full rounded-2xl bg-ink px-6 py-4 font-semibold text-white disabled:opacity-50"
        onClick={onRecommend}
        disabled={!selectedMood || loading}
      >
        {loading ? 'Finding perfect picks...' : 'Recommend for my mood'}
      </button>
    </section>
  );
}
