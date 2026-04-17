import { useCallback } from 'react'

export function useRiskRow(onToggle: () => void) {
  const handleToggle = useCallback(onToggle, [onToggle])
  return { handleToggle }
}
