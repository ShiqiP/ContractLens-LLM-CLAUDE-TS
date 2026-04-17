import Card from '@/shared/ui/Card/Card'
import RiskBar from '@/shared/ui/RiskBar/RiskBar'
import TypeChip from '@/shared/ui/TypeChip/TypeChip'
import { useProjectsTable } from './useProjectsTable'
import { ProjectRecord } from '@/features/projects/slices/projectsSlice'

function SortBtn({ label, active, asc, onClick }: { label: string; active: boolean; asc: boolean; onClick: () => void }) {
  return (
    <button
      className="flex items-center gap-1 font-plus-jakarta text-xs font-medium uppercase tracking-wider hover:text-primary transition-colors"
      style={{ color: active ? '#702ae1' : '#595c5d' }}
      onClick={onClick}
    >
      {label}
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M5 1L3 4h4L5 1z" fill={active && asc ? '#702ae1' : '#abadae'} />
        <path d="M5 9L3 6h4l-2 3z" fill={active && !asc ? '#702ae1' : '#abadae'} />
      </svg>
    </button>
  )
}

export default function ProjectsTable() {
  const { sorted, sortKey, sortAsc, handleSort, handleView } = useProjectsTable()

  return (
    <Card className="overflow-hidden p-0">
      {/* Search + filter toolbar */}
      <div className="flex items-center gap-2 px-5 py-3 bg-surface-low border-b border-surface-container">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-lowest"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(171,173,174,0.4)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#abadae" strokeWidth="2" />
            <path d="M21 21l-4.35-4.35" stroke="#abadae" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input type="text" placeholder="Search files…"
            className="bg-transparent font-inter text-sm text-on-surface placeholder-outline-variant outline-none w-36" />
        </div>
        {[
          { label: 'Filter', icon: <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46 22,3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /> },
          { label: 'Date Range', icon: <><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" /><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" /></> },
        ].map(({ label, icon }) => (
          <button key={label} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-lowest font-inter text-sm text-on-surface-variant hover:bg-surface-low transition-colors"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(171,173,174,0.4)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">{icon}</svg>
            {label}
          </button>
        ))}
      </div>

      {/* Header row */}
      <div className="grid items-center px-5 py-3 bg-surface-low"
        style={{ gridTemplateColumns: '1fr 120px 120px 160px 100px' }}>
        <SortBtn label="Document Name" active={sortKey === 'name'} asc={sortAsc} onClick={() => handleSort('name')} />
        <SortBtn label="Analysis Date" active={sortKey === 'date'} asc={sortAsc} onClick={() => handleSort('date')} />
        <span className="font-plus-jakarta text-xs font-medium text-on-surface-variant uppercase tracking-wider">Type</span>
        <SortBtn label="Risk Score" active={sortKey === 'score'} asc={sortAsc} onClick={() => handleSort('score')} />
        <span className="font-plus-jakarta text-xs font-medium text-on-surface-variant uppercase tracking-wider">Actions</span>
      </div>

      {/* Rows */}
      {sorted.map((record: ProjectRecord, i: number) => (
        <div
          key={record.id}
          className="grid items-center px-5 py-4 transition-colors hover:bg-surface-low"
          style={{ gridTemplateColumns: '1fr 120px 120px 160px 100px', background: i % 2 === 0 ? '#ffffff' : '#f9fafb' }}
        >
          <div className="flex items-center gap-3 min-w-0 pr-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(112,42,225,0.08)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
                <polyline points="14,2 14,8 20,8" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="font-inter text-sm text-on-surface truncate">{record.name}</p>
              <p className="font-plus-jakarta text-xs text-on-surface-variant">PDF</p>
            </div>
          </div>
          <span className="font-plus-jakarta text-xs text-on-surface-variant">
            {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <TypeChip type={record.type} />
          <RiskBar score={record.score} />
          <button
            onClick={() => handleView(record)}
            className="font-inter text-xs text-on-surface-variant px-3 py-1.5 rounded-full hover:bg-surface-container transition-colors"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(171,173,174,0.5)' }}
          >
            View Report
          </button>
        </div>
      ))}

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-4 bg-surface-low">
        <span className="font-plus-jakarta text-xs text-on-surface-variant">
          Showing 1–{sorted.length} of {sorted.length} results
        </span>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((p) => (
            <button key={p} className="w-8 h-8 rounded-lg font-plus-jakarta text-xs font-medium transition-colors"
              style={p === 1 ? { background: '#702ae1', color: '#f8f0ff' } : { color: '#595c5d' }}>
              {p}
            </button>
          ))}
          <button className="w-8 h-8 rounded-lg font-plus-jakarta text-xs text-on-surface-variant hover:bg-surface-container transition-colors">›</button>
        </div>
      </div>
    </Card>
  )
}
