import { useMemo } from 'react'

const ringColor = (score) => {
  if (score <= 30) return '#3ddc97'
  if (score <= 60) return '#ffc857'
  return '#ff4d6d'
}

function ScoreGauge({ score = 0, verdict = 'Safe' }) {
  const radius = 76
  const stroke = 12
  const normalizedRadius = radius - stroke * 0.5
  const circumference = normalizedRadius * 2 * Math.PI

  const strokeDashoffset = useMemo(
    () => circumference - (Math.max(0, Math.min(score, 100)) / 100) * circumference,
    [circumference, score]
  )

  return (
    <div className="glass rounded-2xl p-6 shadow-glow">
      <h3 className="font-display text-xl text-cyan">Threat Score</h3>
      <div className="relative mt-5 flex items-center justify-center">
        <svg height={radius * 2} width={radius * 2} className="-rotate-90">
          <circle
            stroke="#1d3a52"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={ringColor(score)}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 850ms ease' }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>
        <div className="absolute text-center">
          <p className="font-display text-4xl font-bold">{score}</p>
          <p className="text-sm text-slate-300">/100</p>
        </div>
      </div>
      <p className="mt-4 text-center font-semibold">{verdict}</p>
    </div>
  )
}

export default ScoreGauge
