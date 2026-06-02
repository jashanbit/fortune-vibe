import { FORTUNE_SYSTEM_PROMPT } from './prompts'
import type {
  GeminiGenerateContentRequest,
  GeminiGenerateContentResponse,
} from './types'

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta'

/** gemini-1.5 계열은 종료됨 — ListModels 기준 사용 가능 모델만 포함 */
const MODEL_FALLBACK_CHAIN = [
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-flash-lite-latest',
  'gemini-2.0-flash-lite',
  'gemini-2.0-flash',
] as const

function getApiKey(): string {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) {
    throw new Error(
      'Gemini API 키가 설정되지 않았습니다. .env 파일에 VITE_GEMINI_API_KEY를 추가해 주세요.',
    )
  }
  return apiKey
}

function getModelChain(): string[] {
  const preferred = import.meta.env.VITE_GEMINI_MODEL?.trim()
  if (!preferred) return [...MODEL_FALLBACK_CHAIN]

  return [
    preferred,
    ...MODEL_FALLBACK_CHAIN.filter((model) => model !== preferred),
  ]
}

function extractText(data: GeminiGenerateContentResponse): string {
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
  if (!text) {
    throw new Error('AI 응답을 읽을 수 없습니다.')
  }
  return text
}

function isQuotaOrRateLimitError(message: string, status: number): boolean {
  const lower = message.toLowerCase()
  return (
    status === 429 ||
    lower.includes('quota') ||
    lower.includes('rate limit') ||
    lower.includes('resource exhausted')
  )
}

function isModelUnavailableError(message: string, status: number): boolean {
  const lower = message.toLowerCase()
  return (
    status === 404 ||
    lower.includes('not found') ||
    lower.includes('not supported') ||
    lower.includes('is not found for api version')
  )
}

function formatUserError(message: string, status: number): string {
  if (isModelUnavailableError(message, status)) {
    return '선택한 AI 모델을 사용할 수 없습니다. 다른 모델로 자동 재시도합니다.'
  }

  if (!isQuotaOrRateLimitError(message, status)) {
    return message
  }

  const retryMatch = message.match(/retry in ([\d.]+)s/i)
  const seconds = retryMatch ? Math.ceil(Number(retryMatch[1])) : null

  if (seconds) {
    return `API 사용 한도에 도달했습니다. 약 ${seconds}초 후에 다시 시도해 주세요.`
  }

  return (
    'API 무료 사용 한도에 도달했습니다. 잠시 후 다시 시도하거나 ' +
    'Google AI Studio(https://aistudio.google.com)에서 요금제·한도를 확인해 주세요.'
  )
}

async function generateWithModel(
  model: string,
  prompt: string,
  apiKey: string,
): Promise<string> {
  const body: GeminiGenerateContentRequest = {
    systemInstruction: {
      parts: [{ text: FORTUNE_SYSTEM_PROMPT }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
  }

  const response = await fetch(
    `${GEMINI_API_BASE}/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
  )

  const data = (await response.json()) as GeminiGenerateContentResponse

  if (!response.ok) {
    const rawMessage =
      data.error?.message ?? `API 요청 실패 (${response.status})`
    throw new Error(formatUserError(rawMessage, response.status), {
      cause: { model, status: response.status, rawMessage },
    })
  }

  return extractText(data)
}

export async function generateFortune(prompt: string): Promise<string> {
  const apiKey = getApiKey()
  const trimmed = prompt.trim()
  if (!trimmed) {
    throw new Error('질문을 입력해 주세요.')
  }

  const models = getModelChain()
  const retryableErrors: string[] = []

  for (const model of models) {
    try {
      return await generateWithModel(model, trimmed, apiKey)
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const cause = error.cause as
        | { status?: number; rawMessage?: string }
        | undefined
      const rawMessage = cause?.rawMessage ?? error.message
      const status = cause?.status ?? 0

      if (
        isQuotaOrRateLimitError(rawMessage, status) ||
        isModelUnavailableError(rawMessage, status)
      ) {
        retryableErrors.push(`[${model}] ${rawMessage}`)
        continue
      }

      throw error
    }
  }

  if (retryableErrors.length > 0) {
    const last = retryableErrors[retryableErrors.length - 1]!
    if (last.toLowerCase().includes('quota')) {
      throw new Error(formatUserError(last, 429))
    }
    throw new Error(
      '사용 가능한 AI 모델을 찾지 못했습니다. .env의 VITE_GEMINI_MODEL을 gemini-2.5-flash-lite로 설정해 주세요.',
    )
  }

  throw new Error('운세를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
}
