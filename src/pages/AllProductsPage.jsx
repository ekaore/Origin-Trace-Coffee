import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../data/translations';
import ProductFilters from '../components/shop/ProductFilters';
import ProductGrid from '../components/shop/ProductGrid';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function AllProductsPage() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  useDocumentTitle(t('shop.all.title'));

  const allProducts = translations[lang].products;

  const filterOrigin = searchParams.get('origin') || 'all';
  const filterRoast  = searchParams.get('roast')  || 'all';
  const sortBy       = searchParams.get('sort')   || 'default';

  const setFilter = (key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value === 'all' || value === 'default') next.delete(key);
      else next.set(key, value);
      return next;
    });
  };

  const filters    = { origin: filterOrigin, roast: filterRoast };
  const onFilterChange = (newFilters) => {
    Object.entries(newFilters).forEach(([k, v]) => setFilter(k, v));
  };

  const filtered = useMemo(() => {
    let result = allProducts;
    if (filterOrigin !== 'all') result = result.filter(p => p.origin === filterOrigin);
    if (filterRoast  !== 'all') result = result.filter(p => p.roast  === filterRoast);
    if (sortBy === 'price_asc')  result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [allProducts, filterOrigin, filterRoast, sortBy]);

  return (
    <main className="pt-32 pb-24 lg:pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <header className="mb-12">
          <p className="handwritten text-baked mb-3">{t('shop.subtitle')}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-soil">{t('shop.all.title')}</h1>
          <p className="text-muted mt-4 text-sm">{t('shop.note')}</p>
        </header>

        <ProductFilters
          products={allProducts}
          filters={filters}
          onFilterChange={onFilterChange}
          sortBy={sortBy}
          onSortChange={v => setFilter('sort', v)}
        />

        <p className="text-xs text-muted mb-6">
          {filtered.length} {t('shop.results')}
        </p>

        <ProductGrid products={filtered} allProducts={allProducts} />
      </div>
    </main>
  );
}
