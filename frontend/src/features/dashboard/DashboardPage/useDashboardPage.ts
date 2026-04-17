import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

export function useDashboardPage() {
  const navigate = useNavigate()
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  const goToAnalyst = useCallback(() => navigate('/analyst'), [navigate])
  const openLogin = useCallback(() => setIsLoginOpen(true), [])
  const closeLogin = useCallback(() => setIsLoginOpen(false), [])

  return { goToAnalyst, isLoginOpen, openLogin, closeLogin }
}
