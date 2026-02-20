import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../data/translations';
import RevealOnScroll from '../ui/RevealOnScroll';
import OriginTabs from '../ui/OriginTabs';
import OriginDetail from '../ui/OriginDetail';

export default function OriginsSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const origins = translations[lang].origins;

  return (
    <section id="origins" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll className="text-center mb-16">
          <p className="handwritten text-baked mb-3">{t('origins.subtitle')}</p>
          <h2 className="font-display text-3xl sm:text-4xl text-soil">{t('origins.title')}</h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">{t('origins.desc')}</p>
        </RevealOnScroll>
        <RevealOnScroll delay={1}><OriginTabs origins={origins} activeIndex={activeIndex} onSelect={setActiveIndex} /></RevealOnScroll>
        <RevealOnScroll delay={2}><OriginDetail key={activeIndex} origin={origins[activeIndex]} /></RevealOnScroll>
      </div>
    </section>
  );
}
