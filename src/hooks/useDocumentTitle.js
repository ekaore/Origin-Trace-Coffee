import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    const base = '溯源';
    document.title = title ? `${title} — ${base}` : base;
    return () => { document.title = base; };
  }, [title]);
}
