import {
  contextOptions,
  darkToleranceOptions,
  energyOptions,
  genres,
  languages,
  lengthOptions
} from '../utils/moods';

export default function PreferencesForm({ value, onChange }) {
  const set = (field, next) => onChange({ ...value, [field]: next });

  return (
    <div className="grid gap-4 rounded-3xl border border-white/50 bg-white/65 p-6 shadow-glow backdrop-blur">
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-sm font-semibold">Genre</label>
        <select className="rounded-xl border p-2" value={value.genre} onChange={(e) => set('genre', e.target.value)}>
          <option value="">Any</option>
          {genres.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-sm font-semibold">Language</label>
        <select className="rounded-xl border p-2" value={value.language} onChange={(e) => set('language', e.target.value)}>
          <option value="">Auto by location</option>
          {languages.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>

      <Slider field="darkTolerance" title="Dark content tolerance" options={darkToleranceOptions} value={value.darkTolerance} onSet={set} />
      <Slider field="energyLevel" title="Energy level" options={energyOptions} value={value.energyLevel} onSet={set} />
      <Slider field="lengthPreference" title="Content length" options={lengthOptions} value={value.lengthPreference} onSet={set} />

      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-sm font-semibold">Watching context</label>
        <select className="rounded-xl border p-2" value={value.watchContext} onChange={(e) => set('watchContext', e.target.value)}>
          {contextOptions.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}

function Slider({ field, title, options, value, onSet }) {
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold">{title}</label>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSet(field, option)}
            className={`rounded-xl border px-3 py-2 text-sm ${value === option ? 'border-ink bg-ink text-white' : 'border-zinc-300 bg-white'}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
