import { useLanguage } from '../../contexts/LanguageContext';

export default function ProductFilters({ products, filters, onFilterChange, sortBy, onSortChange }) {
  const { t } = useLanguage();

  const origins = ['all', ...new Set(products.map(p => p.origin))];
  const roasts  = ['all', ...new Set(products.map(p => p.roast))];

  return (
    <div className="flex flex-wrap gap-8 mb-8 pb-8 border-b border-border/30">
      {/* Origin filter */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted uppercase tracking-wider">{t('shop.filter.origin')}</p>
        <div className="flex flex-wrap gap-2">
          {origins.map(origin => (
            <button
              key={origin}
              onClick={() => onFilterChange({ ...filters, origin })}
              className={`px-3 py-1 text-sm border transition-colors ${
                filters.origin === origin
                  ? 'border-soil text-soil bg-cream'
                  : 'border-border/50 text-muted hover:border-border hover:text-soil'
              }`}
            >
              {origin === 'all' ? t('shop.filter.all') : origin}
            </button>
          ))}
        </div>
      </div>

      {/* Roast filter */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted uppercase tracking-wider">{t('shop.filter.roast')}</p>
        <div className="flex flex-wrap gap-2">
          {roasts.map(roast => (
            <button
              key={roast}
              onClick={() => onFilterChange({ ...filters, roast })}
              className={`px-3 py-1 text-sm border transition-colors ${
                filters.roast === roast
                  ? 'border-soil text-soil bg-cream'
                  : 'border-border/50 text-muted hover:border-border hover:text-soil'
              }`}
            >
              {roast === 'all' ? t('shop.filter.all') : roast}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="flex flex-col gap-2 ml-auto">
        <p className="text-xs text-muted uppercase tracking-wider">{t('shop.sort.label')}</p>
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="px-3 py-1 text-sm border border-border/50 bg-transparent text-muted hover:border-border focus:border-soil focus:text-soil outline-none cursor-pointer"
        >
          <option value="default">{t('shop.sort.default')}</option>
          <option value="price_asc">{t('shop.sort.price_asc')}</option>
          <option value="price_desc">{t('shop.sort.price_desc')}</option>
        </select>
      </div>
    </div>
  );
}
