import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../data/translations';
import RevealOnScroll from '../ui/RevealOnScroll';

export default function JournalSection() {
  const { lang, t } = useLanguage();
  const journals = translations[lang].journals;

  return (
    <section id="journal" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="handwritten text-baked mb-3">{t('journal.subtitle')}</p>
            <h2 className="font-display text-3xl sm:text-4xl text-soil">{t('journal.title')}</h2>
          </div>
          <Link to="/journal" className="nav-link text-muted hover:text-soil transition-colors">
            {t('journal.viewall')}
          </Link>
        </RevealOnScroll>
        <div className="grid md:grid-cols-2 gap-8">
          {journals.map((journal, i) => (
            <RevealOnScroll key={journal.slug} delay={i + 1}>
              <Link to={`/journal/${journal.slug}`} className="block group">
                <article className="cursor-pointer border-b border-border/30 pb-8">
                  <p className="text-xs text-muted mb-2">{journal.date}</p>
                  <h3 className="font-display text-xl text-soil group-hover:text-baked transition-colors mb-3">
                    {journal.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-4">{journal.excerpt}</p>
                  <span className="text-xs text-baked/70 group-hover:text-baked transition-colors">
                    {t('journal.readmore')}
                  </span>
                </article>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
