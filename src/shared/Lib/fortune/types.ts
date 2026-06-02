export type FortuneState = {
  prompt: string
  result: string | null
  is_loading: boolean
  error: string | null
}

export type FortuneAction =
  | { type: 'SET_PROMPT'; payload: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS'; payload: string }
  | { type: 'SUBMIT_ERROR'; payload: string }
