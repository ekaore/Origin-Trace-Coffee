import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import translations from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('preferredLang');
      return saved && translations[saved] ? saved : 'zh';
    } catch {
      return 'zh';
    }
  });

  const setLang = useCallback((newLang) => {
    setLangState(newLang);
    try { localStorage.setItem('preferredLang', newLang); } catch {}
  }, []);

  useEffect(() => {
    const langMap = { ru: 'ru', en: 'en', zh: 'zh-CN' };
    document.documentElement.lang = langMap[lang] ?? 'zh-CN';
  }, [lang]);

  const t = useCallback((key) => {
    return translations[lang]?.[key] ?? translations['en']?.[key] ?? translations['zh']?.[key] ?? key;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
