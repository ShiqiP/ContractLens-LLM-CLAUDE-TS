import { useState, useCallback } from 'react'

export function useLoginModal() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = useCallback(
    async (e: React.FormEvent, onSuccess?: () => void) => {
      e.preventDefault()
      setIsLoading(true)
      // Placeholder — real auth wired later via GraphQL
      await new Promise((r) => setTimeout(r, 800))
      setIsLoading(false)
      onSuccess?.()
    },
    []
  )

  return { email, setEmail, password, setPassword, isLoading, handleSubmit }
}
