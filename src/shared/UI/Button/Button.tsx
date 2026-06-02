import type { ButtonHTMLAttributes } from 'react'
import './Button.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean
}

export function Button({
  children,
  className = '',
  disabled,
  isLoading = false,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`fv-button ${className}`.trim()}
      disabled={disabled || isLoading}
      {...props}
    >
      {children}
    </button>
  )
}
