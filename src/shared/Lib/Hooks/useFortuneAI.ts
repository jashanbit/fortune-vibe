import { useCallback, useState } from 'react'
import { generateFortune } from '../../API'

type FortuneAIState = {
  result: string | null
  is_loading: boolean
  error: string | null
}

const initialState: FortuneAIState = {
  result: null,
  is_loading: false,
  error: null,
}

export function useFortuneAI() {
  const [state, setState] = useState<FortuneAIState>(initialState)

  const fetchFortune = useCallback(async (prompt: string) => {
    const trimmed = prompt.trim()
    if (!trimmed) return

    setState({
      result: null,
      is_loading: true,
      error: null,
    })

    try {
      const result = await generateFortune(trimmed)
      setState({ result, is_loading: false, error: null })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : '운세를 불러오지 못했습니다.'
      setState({ result: null, is_loading: false, error: message })
    }
  }, [])

  const resetFortune = useCallback(() => {
    setState(initialState)
  }, [])

  return {
    result: state.result,
    is_loading: state.is_loading,
    error: state.error,
    fetchFortune,
    resetFortune,
  }
}
