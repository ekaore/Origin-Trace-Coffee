import { useLanguage } from '../../contexts/LanguageContext';
import ProductCard from '../ui/ProductCard';

export default function ProductGrid({ products, allProducts }) {
  const { t } = useLanguage();

  if (products.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-muted">{t('shop.empty')}</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => {
        const originalIndex = allProducts.findIndex(p => p.id === product.id);
        return (
          <ProductCard key={product.id} product={product} productIndex={originalIndex} />
        );
      })}
    </div>
  );
}
