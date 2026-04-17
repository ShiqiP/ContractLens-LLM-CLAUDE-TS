import { useState, useCallback } from 'react'

const TOTAL_PAGES = 12

export function useDocumentViewer() {
  const [currentPage, setCurrentPage] = useState(4)

  const prevPage = useCallback(() => setCurrentPage((p) => Math.max(1, p - 1)), [])
  const nextPage = useCallback(() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1)), [])

  return { currentPage, totalPages: TOTAL_PAGES, prevPage, nextPage }
}
