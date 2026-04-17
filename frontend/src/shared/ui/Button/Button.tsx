import { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: ReactNode
}

const SIZE: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled,
  className = '',
  children,
  style,
  ...rest
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-inter font-medium transition-all ${SIZE[size]} ${fullWidth ? 'w-full' : ''}`

  const variants: Record<Variant, { className: string; style?: React.CSSProperties }> = {
    primary: {
      className: 'bg-primary-gradient text-on-primary hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed',
      style: { boxShadow: disabled ? 'none' : '0 8px 24px rgba(112,42,225,0.25)' },
    },
    outline: {
      className: 'text-primary hover:bg-surface-low',
      style: { boxShadow: 'inset 0 0 0 1.5px #702ae1' },
    },
    secondary: {
      className: 'bg-surface-high text-on-surface-variant hover:bg-surface-container',
    },
    ghost: {
      className: 'text-on-surface-variant hover:text-on-surface',
      style: { boxShadow: 'inset 0 0 0 1.5px rgba(171,173,174,0.5)' },
    },
  }

  const v = variants[variant]

  return (
    <button
      disabled={disabled}
      className={`${base} ${v.className} ${className}`}
      style={{ ...v.style, ...style }}
      {...rest}
    >
      {children}
    </button>
  )
}
