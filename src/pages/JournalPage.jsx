import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function JournalPage() {
  const { lang, t } = useLanguage();
  const journals = translations[lang].journals;
  useDocumentTitle(t('journal.all.title'));

  return (
    <main className="pt-32 pb-24 lg:pb-32">
      <div className="max-w-3xl mx-auto px-6">
        <header className="mb-16">
          <p className="handwritten text-baked mb-3">{t('journal.subtitle')}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-soil">{t('journal.all.title')}</h1>
        </header>

        <div className="space-y-0">
          {journals.map((journal, i) => (
            <Link
              key={journal.slug}
              to={`/journal/${journal.slug}`}
              className="block group border-t border-border/30 py-10 last:border-b last:border-border/30"
            >
              <article>
                <p className="text-xs text-muted mb-3">{journal.date}</p>
                <h2 className="font-display text-2xl text-soil group-hover:text-baked transition-colors mb-4">
                  {journal.title}
                </h2>
                <p className="text-muted text-sm leading-relaxed mb-4">{journal.excerpt}</p>
                <span className="text-xs text-baked/80 group-hover:text-baked transition-colors">
                  {t('journal.readmore')}
                </span>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
