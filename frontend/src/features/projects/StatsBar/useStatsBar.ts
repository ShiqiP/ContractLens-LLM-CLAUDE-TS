interface StatsBarProps {
  totalAnalyzed: number
  highRiskCount: number
  avgScore: number
}

export function useStatsBar({ totalAnalyzed, highRiskCount, avgScore }: StatsBarProps) {
  return { totalAnalyzed, highRiskCount, avgScore }
}
