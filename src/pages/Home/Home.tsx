import { FortuneResult } from '../../features/Fortune_Result'
import { UserInput } from '../../features/User_Input'
import { Button, PlasmaBall } from '../../shared/UI'
import { useFortuneState } from './model'
import './Home.css'

export function Home() {
  const { prompt, result, is_loading, error, setPrompt, submitFortune, canSubmit } =
    useFortuneState()

  return (
    <main className="home">
      <div className="home__cosmos" aria-hidden="true">
        <div className="home__zodiac-ring" />
        <div className="home__stars" />
      </div>

      <header className="home__header">
        <PlasmaBall size="lg" className="home__plasma" />
        <h1 className="home__title">
          <span className="home__title-line home__title-line--white">오늘의</span>
          <span className="home__title-line home__title-line--yellow">운세</span>
        </h1>
        <p className="home__brand">Fortune Vibe</p>
        <p className="home__subtitle">별자리가 당신의 질문에 답합니다 ✦</p>
      </header>

      <div className="home__card">
        <UserInput
          prompt={prompt}
          onPromptChange={setPrompt}
          disabled={is_loading}
        />

        <div className="home__actions">
          <Button
            isLoading={is_loading}
            disabled={!canSubmit}
            onClick={submitFortune}
          >
            운세 보기
          </Button>
        </div>

        <FortuneResult result={result} is_loading={is_loading} error={error} />
      </div>
    </main>
  )
}
