import Card from '../../../shared/ui/Card/Card'
import { useStatsBar } from './useStatsBar'

interface StatsBarProps {
  totalAnalyzed: number
  highRiskCount: number
  avgScore: number
}

export default function StatsBar(props: StatsBarProps) {
  const { totalAnalyzed, highRiskCount, avgScore } = useStatsBar(props)

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <Card variant="gradient" className="p-5">
        <p className="font-plus-jakarta text-xs text-white/60 uppercase tracking-widest mb-3">Monthly Performance</p>
        <p className="font-manrope font-bold text-4xl text-white mb-1">{totalAnalyzed}</p>
        <p className="font-inter text-sm text-white/80 leading-relaxed">
          Documents analyzed this month. You've reached 85% of your quota.
        </p>
      </Card>

      <Card className="p-5">
        <p className="font-plus-jakarta text-xs text-on-surface-variant uppercase tracking-widest mb-3">High Risk Flagged</p>
        <div className="flex items-center gap-2 mb-1">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" fill="rgba(176,13,106,0.15)" stroke="#b00d6a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="9" x2="12" y2="13" stroke="#b00d6a" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="17" x2="12.01" y2="17" stroke="#b00d6a" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <p className="font-manrope font-bold text-4xl text-on-surface">{highRiskCount}</p>
        </div>
        <p className="font-inter text-sm text-on-surface-variant">Requires immediate legal review</p>
      </Card>

      <Card className="p-5">
        <p className="font-plus-jakarta text-xs text-on-surface-variant uppercase tracking-widest mb-3">Average Score</p>
        <p className="font-manrope font-bold text-4xl text-on-surface mb-1">{avgScore}%</p>
        <p className="font-inter text-sm text-on-surface-variant">Document compliance average</p>
      </Card>
    </div>
  )
}
