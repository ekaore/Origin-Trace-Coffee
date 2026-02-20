import { useLanguage } from '../../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-16 border-t border-border/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <p className="font-display text-2xl text-soil mb-4">{t('footer.brand')}</p>
            <p className="text-muted text-sm leading-relaxed max-w-sm">{t('footer.desc')}</p>
          </div>
          <div>
            <p className="text-soil font-medium mb-4">{t('footer.explore')}</p>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#origins" className="hover:text-soil transition-colors">{t('footer.origins')}</a></li>
              <li><a href="#process" className="hover:text-soil transition-colors">{t('footer.process')}</a></li>
              <li><a href="#" className="hover:text-soil transition-colors">{t('footer.brewing')}</a></li>
              <li><a href="#journal" className="hover:text-soil transition-colors">{t('footer.journal')}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-soil font-medium mb-4">{t('footer.contact')}</p>
            <ul className="space-y-2 text-sm text-muted">
              <li>hello@origintrace.coffee</li>
              <li>{t('footer.address')}</li>
              <li>{t('footer.hours')}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-border/30">
          <p className="text-xs text-muted">{t('footer.copyright')}</p>
          <div className="flex gap-6">
            <a href="#" className="text-muted hover:text-soil transition-colors text-xs">{t('footer.privacy')}</a>
            <a href="#" className="text-muted hover:text-soil transition-colors text-xs">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
