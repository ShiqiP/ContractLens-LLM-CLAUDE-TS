import NavBar from '@/shared/components/NavBar/NavBar'
import LoginModal from '@/shared/components/LoginModal/LoginModal'
import StatsBar from '../StatsBar/StatsBar'
import ProjectsTable from '../ProjectsTable/ProjectsTable'
import { useProjectsPage } from './useProjectsPage'
import { PROJECT_NAME } from '@/constants'

export default function ProjectsPage() {
  const { totalAnalyzed, highRiskCount, avgScore, isLoginOpen, openLogin, closeLogin } = useProjectsPage()

  return (
    <div className="min-h-screen bg-surface">
      <NavBar onLoginClick={openLogin} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="font-manrope font-bold text-3xl text-on-surface tracking-tight mb-1">Analysis History</h1>
          <p className="font-inter text-sm text-on-surface-variant">
            Review and manage your previously analyzed rental agreements and legal documentation.
          </p>
        </div>

        <StatsBar totalAnalyzed={totalAnalyzed} highRiskCount={highRiskCount} avgScore={avgScore} />
        <ProjectsTable />
      </div>

      <footer className="py-6 mt-4 bg-surface-low">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="font-manrope font-semibold text-sm text-on-surface">{PROJECT_NAME}</span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Legal FAQ', 'Support'].map((l) => (
              <button key={l} className="font-plus-jakarta text-xs text-on-surface-variant hover:text-primary transition-colors">{l}</button>
            ))}
          </div>
          <span className="font-plus-jakarta text-xs text-on-surface-variant">© 2026 {PROJECT_NAME} Analytics</span>
        </div>
      </footer>

      <LoginModal isOpen={isLoginOpen} onClose={closeLogin} />
    </div>
  )
}
