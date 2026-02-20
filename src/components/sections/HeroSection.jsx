import { useLanguage } from '../../contexts/LanguageContext';
import RevealOnScroll from '../ui/RevealOnScroll';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <RevealOnScroll className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden grain-overlay bg-cream">
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80" alt="Coffee cup" loading="lazy" className="coffee-img absolute inset-0 w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 z-10 bg-paper/80 backdrop-blur-sm px-4 py-2 shadow-sm" style={{ transform: 'rotate(-2deg)' }}>
              <p className="handwritten text-baked text-sm" dangerouslySetInnerHTML={{ __html: t('hero.label') }} />
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-border/50 pointer-events-none" />
        </RevealOnScroll>
        <div className="order-1 lg:order-2 space-y-8">
          <RevealOnScroll>
            <p className="handwritten text-muted text-lg mb-4">{t('hero.since')}</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-soil leading-tight">
              <span>{t('hero.title1')}</span><br/><span className="text-baked">{t('hero.title2')}</span>
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={1}><p className="text-muted text-lg leading-relaxed max-w-md">{t('hero.desc')}</p></RevealOnScroll>
          <RevealOnScroll delay={2} className="flex flex-wrap gap-6 pt-4">
            <a href="#origins" className="btn-subtle inline-block px-8 py-3 border border-soil text-soil font-display tracking-wide">{t('hero.cta1')}</a>
            <a href="#process" className="nav-link text-muted hover:text-soil transition-colors flex items-center gap-2 py-3">
              <span>{t('hero.cta2')}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
