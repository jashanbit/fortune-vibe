import type { TextareaHTMLAttributes } from 'react'
import './Textarea.css'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
}

export function Textarea({
  label,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const textareaId = id ?? 'fv-textarea'

  return (
    <div className="fv-textarea-field">
      {label ? (
        <label className="fv-textarea-label" htmlFor={textareaId}>
          {label}
        </label>
      ) : null}
      <textarea
        id={textareaId}
        className={`fv-textarea ${className}`.trim()}
        {...props}
      />
    </div>
  )
}
