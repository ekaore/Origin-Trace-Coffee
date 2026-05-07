import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Не локализую через t() — страница временная, переведу когда дотяну
// до нормального контента. Сейчас задача — просто не отдавать 404
// на /about и подобных.
export default function UnderConstruction() {
  useDocumentTitle('TBD');

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-sm">
        <p className="handwritten text-baked text-3xl mb-6">in progress</p>
        <h1 className="font-display text-4xl text-soil mb-4">
          Страница в разработке
        </h1>
        <p className="text-muted text-sm leading-relaxed mb-10">
          Кофе с собой не забыть ☕<br />
          Скоро здесь будет что-то живое.
        </p>
        <Link
          to="/"
          className="btn-subtle inline-block px-8 py-3 border border-soil text-soil font-display tracking-wide"
        >
          На главную
        </Link>
      </div>
    </main>
  );
}
