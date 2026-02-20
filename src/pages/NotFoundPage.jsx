import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle('404');

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <p className="handwritten text-baked text-3xl mb-6">404</p>
        <h1 className="font-display text-4xl text-soil mb-4">{t('notfound.title')}</h1>
        <p className="text-muted text-sm leading-relaxed mb-10">{t('notfound.desc')}</p>
        <Link
          to="/"
          className="btn-subtle inline-block px-8 py-3 border border-soil text-soil font-display tracking-wide"
        >
          {t('notfound.back')}
        </Link>
      </div>
    </main>
  );
}
