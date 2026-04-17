import { useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { RootState } from '@/store'
import { ProjectRecord } from '@/features/projects/slices/projectsSlice'

type SortKey = 'date' | 'score' | 'name'

export function useProjectsTable() {
  const navigate = useNavigate()
  const { projects } = useSelector((s: RootState) => s.projects)

  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortAsc, setSortAsc] = useState(false)

  const handleSort = useCallback((key: SortKey) => {
    setSortKey((prev) => {
      if (prev === key) {
        setSortAsc((a) => !a)
        return prev
      }
      setSortAsc(false)
      return key
    })
  }, [])

  const sorted = [...projects].sort((a, b) => {
    let cmp = 0
    if (sortKey === 'date') cmp = a.date.localeCompare(b.date)
    else if (sortKey === 'score') cmp = a.score - b.score
    else cmp = a.name.localeCompare(b.name)
    return sortAsc ? cmp : -cmp
  })

  const handleView = useCallback((_record: ProjectRecord) => {
    navigate('/analyst')
  }, [navigate])

  return { sorted, sortKey, sortAsc, handleSort, handleView }
}
