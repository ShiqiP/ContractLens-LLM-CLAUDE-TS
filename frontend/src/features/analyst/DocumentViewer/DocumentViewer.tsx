import { useDocumentViewer } from './useDocumentViewer'

const MOCK_DOCUMENT_SECTIONS = [
  {
    title: 'ARTICLE VIII: INDEMNIFICATION',
    paragraphs: [
      { text: '8.1 ', highlight: false },
      { text: 'The Tenant shall indemnify, defend, and hold harmless the Landlord', highlight: true },
      { text: " from and against any and all claims, damages, losses, liabilities, costs, and expenses (including, without limitation, reasonable attorneys' fees and court costs) arising from or relating to (a) any use or occupancy of the Premises.", highlight: false },
      { text: "\n\n8.2 Limitation of Liability. Notwithstanding anything to the contrary contained in this Lease, the Landlord's liability to the Tenant for any default by the Landlord under this Lease shall be limited to the interest of the Landlord in the Premises.", highlight: false },
    ],
  },
  {
    title: 'ARTICLE IX: ASSIGNMENT AND SUBLETTING',
    paragraphs: [
      { text: '9.1 Consent Required. ', highlight: false },
      { text: "Tenant shall not assign this Lease or sublet the whole or any part of the Premises without Landlord's prior written consent", highlight: true },
      { text: ", which consent may be withheld in the Landlord's sole and absolute discretion.", highlight: false },
      { text: '\n\n9.2 Profits from Assignment. In the event of any assignment or sublease, any rent or other consideration paid to Tenant that exceeds the rent payable under this Lease shall be paid immediately to Landlord.', highlight: false },
    ],
  },
]

interface DocumentViewerProps {
  fileName: string | null
  onReset: () => void
}

export default function DocumentViewer({ fileName, onReset }: DocumentViewerProps) {
  const { currentPage, totalPages, prevPage, nextPage } = useDocumentViewer()

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-3 bg-surface-low rounded-t-xl">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
              <polyline points="14,2 14,8 20,8" stroke="#702ae1" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-inter text-sm font-medium text-on-surface truncate">{fileName}</span>
          <span className="font-plus-jakarta text-xs text-on-surface-variant ml-2 flex-shrink-0">Updated hours ago</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-plus-jakarta text-xs text-on-surface-variant">Page {currentPage} of {totalPages}</span>
          <button onClick={onReset} className="font-plus-jakarta text-xs text-on-surface-variant hover:text-primary transition-colors">✕</button>
        </div>
      </div>

      <div className="flex-1 bg-surface-lowest rounded-b-xl p-6 overflow-y-auto" style={{ minHeight: 320 }}>
        {MOCK_DOCUMENT_SECTIONS.map((section) => (
          <div key={section.title} className="mb-6">
            <h4 className="font-inter font-semibold text-sm text-on-surface mb-3 uppercase tracking-wide">
              {section.title}
            </h4>
            <p className="font-inter text-sm text-on-surface leading-relaxed">
              {section.paragraphs.map((part, i) =>
                part.highlight
                  ? <mark key={i} className="rounded px-0.5" style={{ background: 'rgba(176,13,106,0.15)', color: '#b00d6a' }}>{part.text}</mark>
                  : <span key={i}>{part.text}</span>
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3">
        <button onClick={prevPage} className="w-8 h-8 rounded-full bg-surface-low flex items-center justify-center hover:bg-surface-container transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#595c5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="font-plus-jakarta text-xs text-on-surface-variant">Page {currentPage} of {totalPages}</span>
        <button onClick={nextPage} className="w-8 h-8 rounded-full bg-surface-low flex items-center justify-center hover:bg-surface-container transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="#595c5d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
