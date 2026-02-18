import { AlertTriangle, BadgeCheck, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

function FindingsPanel({ title, items, emptyLabel }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="glass rounded-xl p-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left">
        <h4 className="font-display text-lg text-cyan">{title}</h4>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {open && (
        <div className="mt-3 space-y-2">
          {!items?.length && (
            <div className="flex items-center gap-2 text-sm text-safe">
              <BadgeCheck size={16} />
              <span>{emptyLabel}</span>
            </div>
          )}

          {items?.map((item, idx) => (
            <div key={idx} className="rounded-lg border border-stroke bg-slate-950/30 p-3 text-sm">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5" size={15} />
                <div>
                  {item.url && <p className="font-medium">{item.url}</p>}
                  {item.host && <p className="text-cyan">{item.host}</p>}
                  {item.reason && <p>{item.reason}</p>}
                  {item.reasons?.map((reason, rI) => <p key={rI}>• {reason}</p>)}
                  {item.phrase && <p>Phrase: <span className="text-danger">{item.phrase}</span></p>}
                  {item.visible_text && <p>Text: {item.visible_text}</p>}
                  {item.href && <p>Destination: {item.href}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FindingsPanel
