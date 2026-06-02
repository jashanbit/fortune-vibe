import { useCallback, useEffect, useState } from 'react'
import { copyText } from '../clipboard/copyText'

export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return

    const timer = window.setTimeout(() => setCopied(false), resetMs)
    return () => window.clearTimeout(timer)
  }, [copied, resetMs])

  const copy = useCallback(async (text: string) => {
    await copyText(text)
    setCopied(true)
  }, [])

  return { copy, copied }
}
