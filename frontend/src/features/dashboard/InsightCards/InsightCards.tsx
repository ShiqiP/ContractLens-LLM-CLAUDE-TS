import Card from '@/shared/ui/Card/Card'
import { useInsightCards } from './useInsightCards'

interface InsightCardsProps {
  openLogin: () => void
}

export default function InsightCards({ openLogin }: InsightCardsProps) {
  const { handleStartAudit } = useInsightCards(openLogin)

  return (
    <div className="hidden lg:flex flex-col gap-4 pt-4">
      {/* Curator's Instant Note */}
      <Card variant="glass" className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-primary-gradient flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 8L5 2L8 8H6.5L5 5L3.5 8H2Z" fill="#f8f0ff" />
            </svg>
          </div>
          <p className="font-plus-jakarta text-xs font-medium text-primary uppercase tracking-wider">{"Curator's Instant Note"}</p>
        </div>
        <p className="font-inter text-sm text-on-surface leading-relaxed italic mb-4">
          "Three of your recent documents contain non-standard indemnity clauses that exceed 50th-level liability caps. I've flagged these for urgent review in your workspace."
        </p>
        <div className="flex items-center gap-2">
          {['JL', 'KM', 'PT'].map((init) => (
            <div key={init} className="w-7 h-7 rounded-full bg-primary-gradient flex items-center justify-center font-plus-jakarta text-xs text-on-primary font-medium">
              {init}
            </div>
          ))}
          <span className="font-plus-jakarta text-xs text-on-surface-variant ml-1">+2 colleagues flagged this</span>
        </div>
      </Card>

      {/* Deep Scan Engine */}
      <Card variant="gradient" className="p-6">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2" />
            <path d="M21 21l-4.35-4.35" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h3 className="font-manrope font-bold text-lg text-white mb-1">Deep Scan Engine</h3>
        <p className="font-inter text-sm text-white/75 leading-relaxed mb-5">
          Run a comprehensive audit on your entire document library using our latest legal model v4.2.
        </p>
        <button
          onClick={handleStartAudit}
          className="px-5 py-2.5 rounded-full bg-white text-primary font-inter font-medium text-sm hover:bg-white/90 transition-colors"
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
        >
          Start Audit
        </button>
      </Card>

      {/* Market Compliance Update */}
      <Card className="overflow-hidden p-0">
        <div className="h-28 bg-surface-container flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="#e6e8ea" />
            <path d="M10 30V18l10-8 10 8v12H24v-8h-8v8H10z" fill="#abadae" />
          </svg>
        </div>
        <div className="p-4">
          <p className="font-manrope font-semibold text-sm text-on-surface mb-1">Market Compliance Update</p>
          <p className="font-inter text-xs text-on-surface-variant leading-relaxed mb-3">
            Our analyzer has been updated with the latest NYC rental legislation (2026 Amendments). Re-running analysis on active Manhattan portfolio is recommended.
          </p>
          <button className="font-inter text-xs text-primary font-medium hover:underline">
            Update Portfolio →
          </button>
        </div>
      </Card>
    </div>
  )
}
