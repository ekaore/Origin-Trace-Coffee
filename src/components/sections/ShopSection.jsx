import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import translations from '../../data/translations';
import RevealOnScroll from '../ui/RevealOnScroll';
import ProductCard from '../ui/ProductCard';

export default function ShopSection() {
  const { lang, t } = useLanguage();
  const allProducts = translations[lang].products;
  const featured = allProducts.filter(p => p.featured);

  return (
    <section id="shop" className="py-24 lg:py-32 border-t border-border/30">
      <div className="max-w-4xl mx-auto px-6">
        <RevealOnScroll className="text-center mb-12">
          <p className="handwritten text-baked mb-3">{t('shop.subtitle')}</p>
          <h2 className="font-display text-3xl sm:text-4xl text-soil">{t('shop.title')}</h2>
          <p className="text-muted mt-4 text-sm">{t('shop.note')}</p>
        </RevealOnScroll>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => {
            const originalIndex = allProducts.findIndex(p => p.id === product.id);
            return (
              <RevealOnScroll key={product.id} delay={(originalIndex % 3) + 1}>
                <ProductCard product={product} productIndex={originalIndex} />
              </RevealOnScroll>
            );
          })}
        </div>
        <RevealOnScroll className="text-center mt-12 flex flex-col items-center gap-4">
          <Link to="/shop" className="text-soil hover:text-baked transition-colors text-sm font-display">
            {t('shop.viewall')}
          </Link>
          <a href="#" className="text-muted hover:text-soil transition-colors text-sm">{t('shop.subscription')}</a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
