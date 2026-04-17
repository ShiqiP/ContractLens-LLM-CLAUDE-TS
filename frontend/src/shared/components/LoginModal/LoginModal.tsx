import { useLoginModal } from './useLoginModal'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
  reason?: string
}

export default function LoginModal({ isOpen, onClose, onSuccess, reason }: LoginModalProps) {
  const { email, setEmail, password, setPassword, isLoading, handleSubmit } = useLoginModal()

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" />

      {/* Modal card */}
      <div
        className="relative w-full max-w-md rounded-2xl p-8"
        style={{
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 24px 60px rgba(112, 42, 225, 0.16)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors font-plus-jakarta text-lg"
        >
          ×
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary-gradient flex items-center justify-center mb-4">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 17L10 4L16 17H13L10 10L7 17H4Z" fill="#f8f0ff" />
            </svg>
          </div>
          <h2 className="font-manrope font-bold text-2xl text-on-surface tracking-tight">
            {reason ? 'Sign in to continue' : 'Welcome back'}
          </h2>
          {reason && (
            <p className="mt-1 font-inter text-sm text-on-surface-variant">{reason}</p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={(e) => handleSubmit(e, onSuccess)} className="space-y-4">
          <div>
            <label className="block font-plus-jakarta text-xs font-medium text-on-surface-variant mb-1.5 uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-surface-lowest rounded-xl px-4 py-3 font-inter text-sm text-on-surface outline-none transition-all border-b-2 border-transparent focus:border-primary"
              style={{ boxShadow: 'inset 0 0 0 1px rgba(171,173,174,0.3)' }}
            />
          </div>

          <div>
            <label className="block font-plus-jakarta text-xs font-medium text-on-surface-variant mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-surface-lowest rounded-xl px-4 py-3 font-inter text-sm text-on-surface outline-none transition-all border-b-2 border-transparent focus:border-primary"
              style={{ boxShadow: 'inset 0 0 0 1px rgba(171,173,174,0.3)' }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 rounded-full bg-primary-gradient text-on-primary font-inter font-medium text-sm transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{ boxShadow: '0 8px 24px rgba(112, 42, 225, 0.3)' }}
          >
            {isLoading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-4 text-center font-inter text-sm text-on-surface-variant">
          Not a member?{' '}
          <button className="text-primary font-medium hover:underline">Sign up free</button>
        </p>
      </div>
    </div>
  )
}
