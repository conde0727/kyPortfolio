import type { ReactNode } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

interface Props {
  id: string
  title: string
  children: ReactNode
  className?: string
  titleCenter?: boolean
}

export function SectionWrapper({ id, title, children, className = '', titleCenter = false }: Props) {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
      className={`py-20 ${className}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <h2 className={`text-2xl font-semibold text-[#e6edf3] mb-10 pb-3 border-b border-[#30363d] ${titleCenter ? 'text-center' : ''}`}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
