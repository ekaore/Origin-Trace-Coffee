import { Link, useParams, Navigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function JournalPostPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const journals = translations[lang].journals;
  const post = journals.find(j => j.slug === slug);

  useDocumentTitle(post?.title);

  if (!post) return <Navigate to="/journal" replace />;

  return (
    <main className="pt-32 pb-24 lg:pb-32">
      <div className="max-w-2xl mx-auto px-6">

        <Link to="/journal" className="inline-flex items-center gap-2 text-muted hover:text-soil transition-colors text-sm mb-12">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t('journal.back')}
        </Link>

        <header className="mb-12">
          <p className="text-xs text-muted mb-4">{post.date}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-soil leading-tight">{post.title}</h1>
        </header>

        <div className="space-y-6">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-muted leading-relaxed text-sm">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border/30">
          <Link to="/journal" className="text-muted hover:text-soil transition-colors text-sm">
            {t('journal.back')}
          </Link>
        </div>
      </div>
    </main>
  );
}
