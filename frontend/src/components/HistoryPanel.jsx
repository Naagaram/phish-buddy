function HistoryPanel({ history, onSelect }) {
  return (
    <div className="glass rounded-xl p-4">
      <h4 className="font-display text-lg text-cyan">Scan History</h4>
      <div className="mt-3 space-y-2">
        {!history.length && <p className="text-sm text-slate-300">No scans yet.</p>}
        {history.map((item) => (
          <button
            key={item.id}
            className="w-full rounded-md border border-stroke p-2 text-left text-sm hover:bg-slate-900/50"
            onClick={() => onSelect(item)}
          >
            <div className="flex items-center justify-between">
              <span>{item.verdict}</span>
              <span className="font-semibold">{item.risk_score}</span>
            </div>
            <p className="mt-1 truncate text-xs text-slate-400">{item.preview}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default HistoryPanel
