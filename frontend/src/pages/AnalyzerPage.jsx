import { LoaderCircle, ShieldAlert, Upload } from 'lucide-react'
import { useMemo, useState } from 'react'
import FindingsPanel from '../components/FindingsPanel'
import HistoryPanel from '../components/HistoryPanel'
import ScoreGauge from '../components/ScoreGauge'
import ThreatFeed from '../components/ThreatFeed'
import { analyzeEmail, downloadPdfReport, uploadEml } from '../services/api'
import { verdictColor } from '../utils/format'

const HISTORY_KEY = 'phishguard_scan_history'

function loadHistory() {
  const raw = localStorage.getItem(HISTORY_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10)))
}

function AnalyzerPage() {
  const [emailBody, setEmailBody] = useState('')
  const [emailHeaders, setEmailHeaders] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState(loadHistory)

  const urgencyHighlights = useMemo(() => {
    if (!result?.findings?.urgency_phrases?.length) return emailBody
    let highlighted = emailBody
    result.findings.urgency_phrases.forEach((item) => {
      const escaped = item.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      highlighted = highlighted.replace(new RegExp(escaped, 'ig'), (match) => `[[${match}]]`)
    })
    return highlighted
  }, [emailBody, result])

  const runAnalyze = async () => {
    if (!emailBody.trim()) return
    setLoading(true)
    try {
      const data = await analyzeEmail({ email_body: emailBody, email_headers: emailHeaders || null })
      setResult(data)
      const next = [
        {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          preview: emailBody.slice(0, 80),
          verdict: data.verdict,
          risk_score: data.risk_score,
          email_body: emailBody,
          email_headers: emailHeaders,
          result: data,
        },
        ...history,
      ]
      setHistory(next.slice(0, 10))
      saveHistory(next)
    } finally {
      setLoading(false)
    }
  }

  const onEmlUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setLoading(true)
    try {
      const data = await uploadEml(file)
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  const onDownloadPdf = async () => {
    if (!emailBody.trim()) return
    const blob = await downloadPdfReport({ email_body: emailBody, email_headers: emailHeaders || null })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'phishguard-report.pdf'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <div className="min-h-screen px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="glass rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-cyan" />
            <h1 className="font-display text-3xl">PhishGuard Security Analyzer</h1>
          </div>
          <p className="mt-2 text-slate-300">Analyze suspicious emails using layered phishing intelligence.</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <main className="space-y-6">
            <section className="glass rounded-2xl p-5">
              <label className="mb-2 block text-sm font-semibold">Paste Email Content</label>
              <textarea
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                placeholder="Paste full email body or HTML..."
                className="h-56 w-full rounded-xl border border-stroke bg-slate-950/45 p-4 text-sm text-slate-100 outline-none"
              />

              <label className="mb-2 mt-4 block text-sm font-semibold">Paste Email Headers (Optional)</label>
              <textarea
                value={emailHeaders}
                onChange={(e) => setEmailHeaders(e.target.value)}
                placeholder="Paste raw SMTP headers for SPF/DKIM/DMARC analysis"
                className="h-40 w-full rounded-xl border border-stroke bg-slate-950/45 p-4 text-sm text-slate-100 outline-none"
              />

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={runAnalyze}
                  className="rounded-lg bg-cyan px-4 py-2 font-semibold text-slate-950 hover:brightness-110"
                  disabled={loading}
                >
                  {loading ? 'Running security analysis...' : 'Analyze Email'}
                </button>

                <label className="cursor-pointer rounded-lg border border-stroke px-3 py-2 text-sm hover:bg-slate-900/45">
                  <span className="inline-flex items-center gap-2"><Upload size={15} /> Upload .eml</span>
                  <input type="file" accept=".eml" className="hidden" onChange={onEmlUpload} />
                </label>

                <button onClick={onDownloadPdf} className="rounded-lg border border-stroke px-3 py-2 text-sm hover:bg-slate-900/45">
                  Download PDF Report
                </button>
              </div>

              {loading && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-cyan/40 px-3 py-2 text-sm text-cyan">
                  <LoaderCircle className="animate-spin" size={16} /> Running security analysis...
                </div>
              )}
            </section>

            {result && (
              <section className="grid gap-4 md:grid-cols-2">
                <ScoreGauge score={result.risk_score} verdict={result.verdict} />
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-display text-xl text-cyan">Security Verdict</h3>
                  <p className={`mt-4 text-2xl font-bold ${verdictColor(result.verdict)}`}>{result.verdict}</p>
                  <div className="mt-4 space-y-1 text-sm">
                    <p>Domain Analysis Contribution: {result.score_breakdown.domain}</p>
                    <p>Link Analysis Contribution: {result.score_breakdown.link}</p>
                    <p>Social Engineering Contribution: {result.score_breakdown.urgency}</p>
                    <p>Header Analysis Contribution: {result.score_breakdown.header}</p>
                  </div>
                </div>
              </section>
            )}

            {result && (
              <section className="grid gap-4">
                <FindingsPanel
                  title="Domain & URL Analysis"
                  items={result.findings.domains}
                  emptyLabel="No risky domains detected."
                />
                <FindingsPanel
                  title="Link Mismatch Detection"
                  items={result.findings.suspicious_links}
                  emptyLabel="No deceptive anchor mismatches detected."
                />
                <FindingsPanel
                  title="Social Engineering Detection"
                  items={result.findings.urgency_phrases}
                  emptyLabel="No urgency manipulation phrases flagged."
                />
                <FindingsPanel
                  title="Header Authentication"
                  items={(result.findings.header_results?.details || []).map((detail) => ({ reason: detail }))}
                  emptyLabel="Header checks are clean."
                />
              </section>
            )}

            {result && result.findings?.urgency_phrases?.length > 0 && (
              <section className="glass rounded-2xl p-5">
                <h4 className="font-display text-lg text-cyan">Suspicious Phrase Highlights</h4>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-200">
                  {urgencyHighlights.split(/(\[\[.*?\]\])/g).map((part, i) => {
                    if (part.startsWith('[[') && part.endsWith(']]')) {
                      return <mark key={i} className="rounded bg-danger/30 px-1 text-danger">{part.slice(2, -2)}</mark>
                    }
                    return <span key={i}>{part}</span>
                  })}
                </p>
              </section>
            )}
          </main>

          <aside className="space-y-6">
            <ThreatFeed />
            <HistoryPanel
              history={history}
              onSelect={(entry) => {
                setEmailBody(entry.email_body)
                setEmailHeaders(entry.email_headers)
                setResult(entry.result)
              }}
            />
          </aside>
        </div>
      </div>
    </div>
  )
}

export default AnalyzerPage
