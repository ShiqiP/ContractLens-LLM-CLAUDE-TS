import { useNavBar } from './useNavBar'
import { PROJECT_NAME } from '@/constants'

interface NavBarProps {
  onLoginClick?: () => void
  isAuthenticated?: boolean
}

export default function NavBar({ onLoginClick, isAuthenticated = false }: NavBarProps) {
  const { navItems, isActive, goTo } = useNavBar()

  return (
    <header className="bg-surface-lowest sticky top-0 z-40" style={{ boxShadow: '0 1px 0 rgba(171,173,174,0.3)' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => goTo('/')}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary-gradient flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13L8 3L13 13H10.5L8 8L5.5 13H3Z" fill="#f8f0ff" />
            </svg>
          </div>
          <span className="font-manrope font-700 text-on-surface text-sm tracking-tight">
            {PROJECT_NAME}
          </span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => goTo(item.path)}
              className={`
                relative px-4 py-2 rounded-lg font-inter text-sm font-medium transition-colors
                ${isActive(item.path)
                  ? 'text-primary bg-primary/5'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }
              `}
            >
              {item.label}
              {isActive(item.path) && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary-gradient rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Auth button */}
        {isAuthenticated ? (
          <div className="w-8 h-8 rounded-full bg-primary-gradient flex items-center justify-center font-manrope text-on-primary text-sm font-600">
            U
          </div>
        ) : (
          <button
            onClick={onLoginClick}
            className="px-4 py-2 rounded-full bg-primary-gradient text-on-primary font-inter text-sm font-medium transition-opacity hover:opacity-90"
            style={{ boxShadow: '0 4px 16px rgba(112, 42, 225, 0.25)' }}
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  )
}
