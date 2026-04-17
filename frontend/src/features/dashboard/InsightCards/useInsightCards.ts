import { useCallback } from 'react'

export function useInsightCards(openLogin: () => void) {
  const handleStartAudit = useCallback(openLogin, [openLogin])

  return { handleStartAudit }
}
