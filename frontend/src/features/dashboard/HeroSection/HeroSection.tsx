import Button from '@/shared/ui/Button/Button'
import { useHeroSection } from './useHeroSection'

interface HeroSectionProps {
  goToAnalyst: () => void
  openLogin: () => void
}

export default function HeroSection({ goToAnalyst, openLogin }: HeroSectionProps) {
  const { handleLaunch, handleDemo } = useHeroSection(goToAnalyst, openLogin)

  return (
    <div>
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-plus-jakarta uppercase tracking-widest mb-6"
        style={{ background: 'rgba(112,42,225,0.08)', color: '#702ae1' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        Personalized Content
      </span>

      <h1 className="font-manrope font-extrabold text-5xl text-on-surface leading-[1.1] tracking-tight mb-5">
        Precision Legal<br />Analysis{' '}
        <span className="italic" style={{ backgroundImage: 'linear-gradient(135deg, #702ae1, #b28cff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Redefined.
        </span>
      </h1>

      <p className="font-inter text-base text-on-surface-variant leading-relaxed mb-8 max-w-lg">
        Move beyond simple OCR. Our AI parses complex rental agreements using semantic
        intelligence to surface critical risks before you even read the first page.
      </p>

      <div className="flex items-center gap-3 mb-10">
        <Button variant="primary" size="lg" onClick={handleLaunch}>Launch Analyst Tool</Button>
        <Button variant="ghost" size="lg" onClick={handleDemo}>Watch Demo</Button>
      </div>

      <div className="flex items-center gap-8">
        <div>
          <p className="font-plus-jakarta text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Analyses since</p>
          <p className="font-manrope font-bold text-3xl text-on-surface">1,284</p>
        </div>
        <div className="w-px h-10 bg-surface-container" />
        <div>
          <p className="font-plus-jakarta text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">High risk flags</p>
          <p className="font-manrope font-bold text-3xl text-on-surface">42</p>
        </div>
        <div className="w-px h-10 bg-surface-container" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-tertiary-container/30">
          <span className="w-2 h-2 rounded-full bg-tertiary" />
          <span className="font-plus-jakarta text-xs text-on-tertiary-container font-medium">4 require immediate action</span>
        </div>
      </div>
    </div>
  )
}
