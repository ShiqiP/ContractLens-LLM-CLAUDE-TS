import { useState, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { setFile, startAnalysis, setResult, resetAnalyst, AnalysisResult } from '../slices/analystSlice'
import { LOCAL_STORAGE_PREFIX } from '@/constants'

const TOURIST_KEY = `${LOCAL_STORAGE_PREFIX}_used_free_analysis`

const MOCK_RESULT: AnalysisResult = {
  score: 72,
  summary: 'This contract contains several clauses that significantly favour the landlord. Two high-risk provisions require immediate attention before signing.',
  highRisks: [
    {
      id: 'h1',
      title: 'Uncapped Indemnification',
      description: "Article VIII requires the tenant to indemnify the landlord against all losses without any monetary cap, including losses arising from the landlord's own negligence.",
      clause: 'Article VIII, Section 3',
    },
    {
      id: 'h2',
      title: 'Sole Discretion Subletting',
      description: 'The landlord may withhold consent to sublet for any reason whatsoever, with no obligation to act reasonably.',
      clause: 'Article IX, Section 1',
    },
  ],
  mediumRisks: [
    {
      id: 'm1',
      title: 'Holdover Penalty 200%',
      description: "If the tenant remains after the lease term, rent increases to 200% of the monthly rate — double the standard 150% holdover rate.",
      clause: 'Article VI, Section 4',
    },
    {
      id: 'm2',
      title: 'Unilateral Rent Increase',
      description: 'Landlord may increase rent with 30 days notice, with no cap on the percentage increase.',
      clause: 'Article III, Section 2',
    },
  ],
}

export function useAnalystPage() {
  const dispatch = useDispatch()
  const { fileName, status, result } = useSelector((s: RootState) => s.analyst)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [loginReason, setLoginReason] = useState('')

  const isTourist = !localStorage.getItem(`${LOCAL_STORAGE_PREFIX}_auth_token`)
  const hasUsedFree = localStorage.getItem(TOURIST_KEY) === 'true'

  const handleFileSelect = useCallback((file: File) => {
    if (isTourist && hasUsedFree) {
      setLoginReason('You have used your free analysis. Sign in to analyze more contracts.')
      setIsLoginOpen(true)
      return
    }
    dispatch(setFile(file.name))
  }, [dispatch, isTourist, hasUsedFree])

  const handleAnalyze = useCallback(async () => {
    if (!fileName) return
    dispatch(startAnalysis())
    await new Promise((r) => setTimeout(r, 2000))
    dispatch(setResult(MOCK_RESULT))
    if (isTourist) {
      localStorage.setItem(TOURIST_KEY, 'true')
    }
  }, [dispatch, fileName, isTourist])

  const handleReset = useCallback(() => {
    dispatch(resetAnalyst())
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [dispatch])

  const handleFutureAction = useCallback((action: string) => {
    if (isTourist) {
      setLoginReason(`Sign in to ${action}.`)
      setIsLoginOpen(true)
    }
  }, [isTourist])

  const closeLogin = useCallback(() => setIsLoginOpen(false), [])

  const openLoginForUpload = useCallback(() => {
    setLoginReason('You have used your free analysis. Sign in to analyze more contracts.')
    setIsLoginOpen(true)
  }, [])

  return {
    fileName,
    status,
    result,
    fileInputRef,
    isLoginOpen,
    loginReason,
    isTourist,
    handleFileSelect,
    handleAnalyze,
    handleReset,
    handleFutureAction,
    closeLogin,
    openLoginForUpload,
  }
}
