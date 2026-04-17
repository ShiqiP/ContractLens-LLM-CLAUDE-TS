type DocType = 'RESIDENTIAL' | 'Residential' | 'COMMERCIAL' | 'Commercial' | 'ADDENDUM' | 'Addendum'

const STYLES: Record<string, { background: string; color: string }> = {
  residential: { background: 'rgba(59,130,246,0.1)', color: '#1d4ed8' },
  commercial:  { background: 'rgba(245,158,11,0.12)', color: '#92400e' },
  addendum:    { background: 'rgba(16,185,129,0.1)', color: '#065f46' },
}

interface TypeChipProps {
  type: DocType | string
}

export default function TypeChip({ type }: TypeChipProps) {
  const key = type.toLowerCase()
  const style = STYLES[key] ?? { background: '#e6e8ea', color: '#595c5d' }

  return (
    <span
      className="inline-flex font-plus-jakarta text-xs font-medium px-2.5 py-1 rounded-full"
      style={style}
    >
      {type.toUpperCase()}
    </span>
  )
}
