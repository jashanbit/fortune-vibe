import { useCallback, useState } from 'react'
import { useFortuneAI } from '../../../shared/Lib'

export function useFortuneState() {
  const [prompt, setPrompt] = useState('')
  const { result, is_loading, error, fetchFortune } = useFortuneAI()

  const submitFortune = useCallback(() => {
    if (!prompt.trim() || is_loading) return
    void fetchFortune(prompt)
  }, [prompt, is_loading, fetchFortune])

  const canSubmit = prompt.trim().length > 0 && !is_loading

  return {
    prompt,
    result,
    is_loading,
    error,
    setPrompt,
    submitFortune,
    canSubmit,
  }
}
