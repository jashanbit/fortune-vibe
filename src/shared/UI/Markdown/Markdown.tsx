import ReactMarkdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'
import './Markdown.css'

type MarkdownProps = {
  content: string
  className?: string
}

export function Markdown({ content, className = '' }: MarkdownProps) {
  return (
    <div className={`fv-markdown ${className}`.trim()}>
      <ReactMarkdown
        remarkPlugins={[remarkBreaks]}
        components={{
          h2: ({ children }) => <h2 className="fv-markdown__heading">{children}</h2>,
          p: ({ children }) => <p className="fv-markdown__paragraph">{children}</p>,
          ul: ({ children }) => <ul className="fv-markdown__list">{children}</ul>,
          li: ({ children }) => <li className="fv-markdown__item">{children}</li>,
          strong: ({ children }) => (
            <strong className="fv-markdown__bold">{children}</strong>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
