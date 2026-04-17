import { useCallback } from 'react'

export function useHeroSection(goToAnalyst: () => void, openLogin: () => void) {
  const handleLaunch = useCallback(goToAnalyst, [goToAnalyst])
  const handleDemo = useCallback(openLogin, [openLogin])

  return { handleLaunch, handleDemo }
}
