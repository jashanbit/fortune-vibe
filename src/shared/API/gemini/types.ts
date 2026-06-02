export type GeminiGenerateContentRequest = {
  contents: Array<{
    role?: string
    parts: Array<{ text: string }>
  }>
  systemInstruction?: {
    parts: Array<{ text: string }>
  }
}

export type GeminiGenerateContentResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
  }>
  error?: {
    message?: string
    status?: string
  }
}
