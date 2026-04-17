import NavBar from '@/shared/components/NavBar/NavBar'
import LoginModal from '@/shared/components/LoginModal/LoginModal'
import HeroSection from '../HeroSection/HeroSection'
import ActivityFeed from '../ActivityFeed/ActivityFeed'
import InsightCards from '../InsightCards/InsightCards'
import { useDashboardPage } from './useDashboardPage'
import { PROJECT_NAME } from '@/constants'

export default function DashboardPage() {
  const { goToAnalyst, isLoginOpen, openLogin, closeLogin } = useDashboardPage()

  return (
    <div className="min-h-screen bg-surface-lowest">
      <NavBar onLoginClick={openLogin} />

      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <HeroSection goToAnalyst={goToAnalyst} openLogin={openLogin} />
          <div className="mt-10">
            <ActivityFeed />
          </div>
        </div>
        <InsightCards openLogin={openLogin} />
      </section>

      <footer className="bg-surface-low py-6 mt-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="font-plus-jakarta text-xs text-on-surface-variant">© 2026 {PROJECT_NAME}</span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Legal FAQ', 'Support'].map((l) => (
              <button key={l} className="font-plus-jakarta text-xs text-on-surface-variant hover:text-primary transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </footer>

      <LoginModal isOpen={isLoginOpen} onClose={closeLogin} />
    </div>
  )
}
