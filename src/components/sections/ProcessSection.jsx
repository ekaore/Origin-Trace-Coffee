import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../data/translations';
import RevealOnScroll from '../ui/RevealOnScroll';

const icons = [
  <svg key="search" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>,
  <svg key="fire" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
    <path d="M12 2c1 3 3 5 3 8a5 5 0 0 1-10 0c0-3 2-5 3-8 1 2 2 3 2 3s1-1 2-3z"/>
  </svg>,
  <svg key="clock" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>,
  <svg key="coffee" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
    <path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
  </svg>,
];

export default function ProcessSection() {
  const { lang, t } = useLanguage();
  const steps = translations[lang].process;

  return (
    <section id="process" className="py-24 lg:py-32 bg-cream/50">
      <div className="max-w-4xl mx-auto px-6">
        <RevealOnScroll className="text-center mb-20">
          <p className="handwritten text-baked mb-3">{t('process.subtitle')}</p>
          <h2 className="font-display text-3xl sm:text-4xl text-soil">{t('process.title')}</h2>
        </RevealOnScroll>
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px timeline-line" />
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, i) => (
              <RevealOnScroll key={i} delay={(i % 3) + 1}>
                <div className={`relative flex items-start gap-8 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`hidden md:block md:w-1/2 ${i % 2 === 1 ? 'md:text-right' : ''}`}>
                    <div className="inline-block p-4 bg-paper border border-border/50">
                      <div className="w-24 h-24 flex items-center justify-center text-baked">{icons[i]}</div>
                    </div>
                  </div>
                  <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-baked border-4 border-paper" />
                  <div className={`flex-1 pl-16 md:pl-8 ${i % 2 === 1 ? 'md:pr-8 md:pl-0' : ''} md:w-1/2`}>
                    <p className="handwritten text-baked text-sm mb-1">{t('ui.step')} {String(i + 1).padStart(2, '0')}</p>
                    <h3 className="font-display text-2xl text-soil mb-3">{step.title}</h3>
                    <p className="text-muted leading-relaxed text-sm mb-4">{step.desc}</p>
                    <p className="text-xs text-baked/80 border-l-2 border-baked/30 pl-3">{step.detail}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
