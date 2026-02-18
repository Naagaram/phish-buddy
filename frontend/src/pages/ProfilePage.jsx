import TasteGraph from '../components/TasteGraph';

export default function ProfilePage({ profile, history }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-glow">
        <h2 className="font-display text-2xl font-bold">Taste Profile</h2>
        <p className="mb-4 mt-1 text-sm opacity-70">Learns from likes, dislikes, and skips.</p>
        <TasteGraph profile={profile} />

        <div className="mt-6 space-y-2 text-sm">
          <p><span className="font-semibold">Favorite genres:</span> {(profile?.favorite_genres || profile?.favoriteGenres || []).join(', ') || 'N/A'}</p>
          <p><span className="font-semibold">Favorite languages:</span> {(profile?.favorite_languages || profile?.favoriteLanguages || []).join(', ') || 'N/A'}</p>
          <p><span className="font-semibold">Dark tolerance:</span> {profile?.dark_tolerance || profile?.darkTolerance || 'Mild'}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-white/40 bg-white/70 p-6 shadow-glow">
        <h2 className="font-display text-2xl font-bold">Watch History</h2>
        <div className="mt-4 space-y-3">
          {!history.length && <p className="text-sm opacity-70">No watch history yet.</p>}
          {history.map((item) => (
            <div key={item.id} className="rounded-xl border border-zinc-200 bg-white p-3 text-sm">
              <p className="font-semibold">{item.title}</p>
              <p className="opacity-70">Completion: {Number(item.completion_percent || 0).toFixed(0)}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
