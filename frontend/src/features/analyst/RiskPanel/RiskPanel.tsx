import Button from '@/shared/ui/Button/Button'
import ScoreRing from '@/shared/ui/ScoreRing/ScoreRing'
import RiskRow from '../RiskRow/RiskRow'
import { useRiskPanel } from './useRiskPanel'
import { AnalysisResult } from '@/features/analyst/slices/analystSlice'

interface RiskPanelProps {
  status: 'idle' | 'analyzing' | 'done'
  result: AnalysisResult | null
  onFutureAction: (action: string) => void
}

export default function RiskPanel({ status, result, onFutureAction }: RiskPanelProps) {
  const { expandedRisks, toggleRisk } = useRiskPanel()

  return (
    <div className="p-5">
      {status === 'idle' && !result && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-surface-low flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="#595c5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="font-manrope font-semibold text-base text-on-surface mb-1">Ready to analyze</p>
          <p className="font-inter text-sm text-on-surface-variant max-w-xs">
            Upload a contract on the left and click Analyze to see the full risk breakdown here.
          </p>
        </div>
      )}

      {status === 'analyzing' && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 animate-pulse">
            <svg className="animate-spin w-7 h-7" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="rgba(112,42,225,0.2)" strokeWidth="3" />
              <path d="M12 2a10 10 0 0110 10" stroke="#702ae1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <p className="font-manrope font-semibold text-base text-on-surface mb-1">Analyzing contract…</p>
          <p className="font-inter text-sm text-on-surface-variant">Reading every clause for risk signals</p>
        </div>
      )}

      {status === 'done' && result && (
        <div className="space-y-4">
          <div className="flex items-center gap-5">
            <ScoreRing score={result.score} />
            <div>
              <p className="font-manrope font-bold text-xl text-on-surface mb-0.5">Risk Score</p>
              <p className="font-inter text-sm text-on-surface-variant leading-relaxed">
                Higher than 84% of similar leases in the NY region.
              </p>
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', boxShadow: '0 2px 12px rgba(112,42,225,0.08)', borderLeft: '3px solid #702ae1' }}>
            <p className="font-plus-jakarta text-xs text-primary uppercase tracking-wider mb-1.5">AI Executive Summary</p>
            <p className="font-inter text-sm text-on-surface leading-relaxed">{result.summary}</p>
          </div>

          <div>
            <p className="font-plus-jakarta text-xs text-on-surface-variant uppercase tracking-widest mb-3">Identified Risks</p>

            {result.highRisks.length > 0 && (
              <div className="mb-4">
                <p className="font-plus-jakarta text-xs font-medium text-tertiary uppercase tracking-wider mb-2">High Level Risk</p>
                <div className="space-y-2">
                  {result.highRisks.map((r) => (
                    <RiskRow key={r.id} risk={r} variant="high" expanded={expandedRisks.has(r.id)} onToggle={() => toggleRisk(r.id)} />
                  ))}
                </div>
              </div>
            )}

            {result.mediumRisks.length > 0 && (
              <div>
                <p className="font-plus-jakarta text-xs font-medium text-secondary uppercase tracking-wider mb-2">Medium Level Risk</p>
                <div className="space-y-2">
                  {result.mediumRisks.map((r) => (
                    <RiskRow key={r.id} risk={r} variant="medium" expanded={expandedRisks.has(r.id)} onToggle={() => toggleRisk(r.id)} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="primary" className="flex-1" onClick={() => onFutureAction('generate a follow-up email')}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" />
                <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" />
              </svg>
              Generate Email
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => onFutureAction('export a report')}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Export Report
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
