interface RiskBarProps {
  score: number
  width?: number
}

export default function RiskBar({ score, width = 96 }: RiskBarProps) {
  const isHigh = score >= 70
  const isMed = score >= 40 && score < 70
  const color = isHigh ? '#b00d6a' : isMed ? '#6e3ac9' : '#16a34a'
  const trackColor = isHigh ? 'rgba(176,13,106,0.12)' : isMed ? 'rgba(110,58,201,0.12)' : 'rgba(22,163,74,0.12)'
  const fill = isHigh
    ? 'linear-gradient(90deg, #702ae1, #b00d6a)'
    : isMed
    ? 'linear-gradient(90deg, #702ae1, #6e3ac9)'
    : '#16a34a'

  return (
    <div className="flex items-center gap-2.5">
      <div className="relative h-2 rounded-full" style={{ width, background: trackColor }}>
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all"
          style={{ width: `${score}%`, background: fill }}
        />
      </div>
      <span className="font-plus-jakarta text-xs font-medium" style={{ color }}>{score}%</span>
    </div>
  )
}
