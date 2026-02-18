export const verdictColor = (verdict) => {
  if (verdict === 'Safe') return 'text-safe'
  if (verdict === 'Suspicious') return 'text-warn'
  return 'text-danger'
}

export const riskBand = (score) => {
  if (score <= 30) return 'Safe'
  if (score <= 60) return 'Suspicious'
  return 'Likely Phishing'
}
