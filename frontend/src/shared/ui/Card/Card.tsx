import { HTMLAttributes, ReactNode } from 'react'

type Variant = 'default' | 'gradient' | 'glass'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant
  children: ReactNode
}

const VARIANT_STYLE: Record<Variant, React.CSSProperties> = {
  default: {
    background: '#ffffff',
    boxShadow: '0 4px 24px rgba(112,42,225,0.07)',
  },
  gradient: {
    background: 'linear-gradient(135deg, #702ae1 0%, #6e3ac9 100%)',
    boxShadow: '0 8px 28px rgba(112,42,225,0.28)',
  },
  glass: {
    background: 'rgba(255,255,255,0.82)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 12px 40px rgba(112,42,225,0.10)',
    border: '1px solid rgba(255,255,255,0.7)',
  },
}

export default function Card({ variant = 'default', children, className = '', style, ...rest }: CardProps) {
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{ ...VARIANT_STYLE[variant], ...style }}
      {...rest}
    >
      {children}
    </div>
  )
}
