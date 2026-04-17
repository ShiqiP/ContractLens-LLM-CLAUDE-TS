import TypeChip from '@/shared/ui/TypeChip/TypeChip'
import { useActivityFeed } from './useActivityFeed'

export default function ActivityFeed() {
  const { activities } = useActivityFeed()

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-manrope font-semibold text-sm text-on-surface">Recent Activity</h3>
        <button className="font-inter text-xs text-primary hover:underline">View All History →</button>
      </div>
      <div className="space-y-2">
        {activities.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-low hover:bg-surface-container transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-lowest flex items-center justify-center flex-shrink-0"
              style={{ boxShadow: '0 2px 8px rgba(112,42,225,0.06)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
                <polyline points="14,2 14,8 20,8" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-inter text-sm text-on-surface truncate">{item.name}</p>
            </div>
            <TypeChip type={item.type} />
            {item.confidence != null && (
              <span className="font-plus-jakarta text-xs text-on-surface-variant">{item.confidence}%</span>
            )}
            {item.risk && (
              <span className="font-plus-jakarta text-xs px-2 py-0.5 rounded-full bg-tertiary-container/30 text-on-tertiary-container font-medium">
                {item.risk}
              </span>
            )}
            {item.archived && (
              <span className="font-plus-jakarta text-xs text-on-surface-variant">Archived</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
