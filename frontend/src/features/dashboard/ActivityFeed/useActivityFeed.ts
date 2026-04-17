export const RECENT_ACTIVITY = [
  { name: 'Luxury_Loft_Agreement_v2.pdf', type: 'RESIDENTIAL', confidence: 91 as number | null, risk: null as string | null, archived: false },
  { name: 'Downtown_Commercial_Unit_6.docx', type: 'COMMERCIAL', confidence: null as number | null, risk: 'Critical Risk', archived: false },
  { name: 'Portfolio_Audit_Jan_2026.zip', type: 'ADDENDUM', confidence: null as number | null, risk: null, archived: true },
]

export function useActivityFeed() {
  return { activities: RECENT_ACTIVITY }
}
