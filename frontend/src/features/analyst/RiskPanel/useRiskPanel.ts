import { useState, useCallback } from 'react'

export function useRiskPanel() {
  const [expandedRisks, setExpandedRisks] = useState<Set<string>>(new Set())

  const toggleRisk = useCallback((id: string) => {
    setExpandedRisks((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  return { expandedRisks, toggleRisk }
}
