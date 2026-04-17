import { useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'

export function useProjectsPage() {
  const { projects } = useSelector((s: RootState) => s.projects)
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  const totalAnalyzed = projects.length
  const highRiskCount = projects.filter((p) => p.score >= 70).length
  const avgScore = Math.round(projects.reduce((acc, p) => acc + p.score, 0) / projects.length)

  const openLogin = useCallback(() => setIsLoginOpen(true), [])
  const closeLogin = useCallback(() => setIsLoginOpen(false), [])

  return { totalAnalyzed, highRiskCount, avgScore, isLoginOpen, openLogin, closeLogin }
}
