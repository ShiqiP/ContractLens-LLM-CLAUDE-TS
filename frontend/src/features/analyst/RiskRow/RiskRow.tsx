import { Risk } from '@/features/analyst/slices/analystSlice'
import { useRiskRow } from './useRiskRow'

interface RiskRowProps {
  risk: Risk
  variant: 'high' | 'medium'
  expanded: boolean
  onToggle: () => void
}

export default function RiskRow({ risk, variant, expanded, onToggle }: RiskRowProps) {
  const { handleToggle } = useRiskRow(onToggle)

  return (
    <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(241,240,245,0.6)' }}>
      <div className="flex items-start gap-3 px-4 py-3 cursor-pointer" onClick={handleToggle}>
        <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${variant === 'high' ? 'bg-tertiary' : 'bg-secondary'}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <p className="font-inter text-sm font-medium text-on-surface">{risk.title}</p>
            <span className="font-plus-jakarta text-xs text-on-surface-variant">{risk.clause}</span>
          </div>
          {expanded && (
            <p className="font-inter text-xs text-on-surface-variant leading-relaxed mt-1">{risk.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {variant === 'high' && (
            <>
              <button className="font-plus-jakarta text-xs px-2.5 py-1 rounded-full hover:opacity-80 transition-opacity"
                style={{ background: 'rgba(176,13,106,0.12)', color: '#b00d6a' }}>
                Request Redline
              </button>
              <button className="font-plus-jakarta text-xs px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-highest transition-colors">
                Compare Clause
              </button>
            </>
          )}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>
            <path d="M3 5l4 4 4-4" stroke="#595c5d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}
