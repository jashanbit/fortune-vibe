import { useCallback } from 'react'
import { useCopyToClipboard } from '../../../shared/Lib'
import { Button, Loading, Markdown } from '../../../shared/UI'
import './FortuneResult.css'

type FortuneResultProps = {
  result: string | null
  is_loading: boolean
  error: string | null
}

export function FortuneResult({ result, is_loading, error }: FortuneResultProps) {
  const { copy, copied } = useCopyToClipboard()

  const handleShare = useCallback(() => {
    if (!result) return
    void copy(result)
  }, [copy, result])

  const showShare = Boolean(result && !is_loading && !error)

  return (
    <section className="fortune-result" aria-label="운세 결과">
      <h2 className="fortune-result__title">운세 결과</h2>

      <div
        className={`fortune-result__panel${showShare ? ' fortune-result__panel--glow' : ''}`}
      >
        {is_loading ? (
          <Loading />
        ) : error ? (
          <p className="fortune-result__error" role="alert">
            {error}
          </p>
        ) : result ? (
          <div className="fortune-result__text">
            <Markdown content={result} />
          </div>
        ) : (
          <p className="fortune-result__placeholder">
            질문을 입력하고 [운세 보기]를 누르면 AI가 운세를 알려 드려요.
          </p>
        )}
      </div>

      {showShare ? (
        <div className="fortune-result__share">
          <Button
            type="button"
            className="fv-button--ghost"
            onClick={handleShare}
            aria-live="polite"
          >
            {copied ? '기록을 긁어 갔어요 ✦' : '운명의 기록 긁어가기'}
          </Button>
          {copied ? (
            <p className="fortune-result__share-hint" role="status">
              클립보드에 복사되었습니다. 원하는 곳에 붙여 넣어 보세요.
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
