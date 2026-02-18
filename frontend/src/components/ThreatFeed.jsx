const feed = [
  { level: 'HIGH', text: 'Credential harvesting kits trending on .top domains' },
  { level: 'MED', text: 'Increase in account-recovery themed pretext emails' },
  { level: 'HIGH', text: 'New QR-phishing campaign targeting enterprise SSO' },
  { level: 'LOW', text: 'Spike in URL shortener abuse from disposable campaigns' },
]

function ThreatFeed() {
  return (
    <aside className="glass rounded-xl p-4">
      <h4 className="font-display text-lg text-cyan">Threat Intelligence Feed</h4>
      <div className="mt-3 space-y-2 text-sm">
        {feed.map((entry, idx) => (
          <div key={idx} className="rounded-md border border-stroke p-2">
            <span className={`mr-2 font-semibold ${entry.level === 'HIGH' ? 'text-danger' : entry.level === 'MED' ? 'text-warn' : 'text-safe'}`}>
              {entry.level}
            </span>
            <span>{entry.text}</span>
          </div>
        ))}
      </div>
    </aside>
  )
}

export default ThreatFeed
