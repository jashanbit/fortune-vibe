import { Textarea } from '../../../shared/UI'
import './UserInput.css'

type UserInputProps = {
  prompt: string
  onPromptChange: (value: string) => void
  disabled?: boolean
}

export function UserInput({
  prompt,
  onPromptChange,
  disabled = false,
}: UserInputProps) {
  return (
    <section className="user-input" aria-label="질문 입력">
      <Textarea
        label="오늘 궁금한 것을 적어 주세요"
        placeholder="이번 달 연애운이 궁금해요…"
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        disabled={disabled}
      />
    </section>
  )
}
