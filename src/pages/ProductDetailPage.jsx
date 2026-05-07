import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import translations from '../data/translations';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Подсказки по завариванию, разложенные по категории обжарки.
// Цифры подсмотрела на specialty-форумах и проверила на своей V60 —
// для домашнего бариста этого хватает с головой.
const BREWING_TIPS = {
  light: [
    { method: 'V60', ratio: '1:15', temp: '93°C', time: '2:30–3:00' },
    { method: 'Chemex', ratio: '1:17', temp: '90°C', time: '4:00–4:30' },
    { method: 'AeroPress', ratio: '1:12', temp: '88°C', time: '1:30–2:00' },
  ],
  medium: [
    { method: 'AeroPress', ratio: '1:13', temp: '92°C', time: '2:00–2:30' },
    { method: 'French Press', ratio: '1:15', temp: '94°C', time: '4:00' },
    { method: 'Drip', ratio: '1:16', temp: '91°C', time: '5:00–6:00' },
  ],
};

// Костыль с .includes() по трём языкам — потому что обжарка в данных
// хранится строкой переведённого названия, а не айдишником. Знаю, что это
// плохо: добавится четвёртый язык — снова дописывать сюда. В планах вынести
// roast в enum (`light` | `medium-light` | `medium` ...) и матчить по нему,
// но это рефакторинг данных, делаю отдельной задачей.
function getBrewingTips(roast) {
  const r = roast?.toLowerCase() ?? '';
  if (r.includes('light') || r.includes('浅') || r.includes('светл')) return BREWING_TIPS.light;
  if (r.includes('medium-light') || r.includes('中浅') || r.includes('средне-светл')) return BREWING_TIPS.light;
  return BREWING_TIPS.medium;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const { addToCart, showToast } = useCart();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedGrind, setSelectedGrind] = useState(null);

  const allProducts = translations[lang].products;
  const allOrigins  = translations[lang].origins;

  const productIndex = allProducts.findIndex(p => p.id === Number(id));
  const product = allProducts[productIndex];
  const origin  = product != null ? allOrigins[product.originId] : null;

  useDocumentTitle(product?.name);

  if (!product) return <Navigate to="/shop" replace />;

  const grindOptions = [
    { key: 'whole',    label: t('grind.whole') },
    { key: 'coarse',   label: t('grind.coarse') },
    { key: 'medium',   label: t('grind.medium') },
    { key: 'fine',     label: t('grind.fine') },
    { key: 'espresso', label: t('grind.espresso') },
  ];

  const handleAddToCart = () => {
    addToCart(productIndex, selectedGrind ? grindOptions.find(g => g.key === selectedGrind)?.label : null);
    showToast(`${product.name} ${t('cart.added')}`);
    setAdded(true);
    // 1200мс — чисто визуальный фидбек: кнопка успевает побыть с галочкой,
    // потом возвращается в исходное. Это НЕ таймер бизнес-логики и
    // не связан с тостом (у тоста свой таймер 2000мс в showToast).
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <main className="pt-32 pb-24 lg:pb-32">
      <div className="max-w-5xl mx-auto px-6">

        {/* Back */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted hover:text-soil transition-colors text-sm mb-10">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t('product.back')}
        </Link>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden grain-overlay bg-cream">
              {!imgError ? (
                <>
                  {!imgLoaded && <div className="absolute inset-0 img-skeleton" />}
                  <img
                    src={origin?.img}
                    alt={origin?.name}
                    loading="lazy"
                    className="coffee-img absolute inset-0 w-full h-full object-cover"
                    style={{ zIndex: 1 }}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 1 }}>
                  <p className="font-display text-soil/30 text-3xl text-center px-6">{origin?.name}</p>
                </div>
              )}
              {origin && (
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/50 to-transparent z-10">
                  <p className="handwritten text-white/90">{origin.region}</p>
                  <p className="text-white/70 text-xs mt-1">{origin.farm}</p>
                </div>
              )}
            </div>
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border border-border/50 pointer-events-none" />
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="handwritten text-baked mb-2">{product.origin} · {product.roast}</p>
              <h1 className="font-display text-3xl sm:text-4xl text-soil mb-4">{product.name}</h1>
              {origin && <p className="text-muted leading-relaxed text-sm">{origin.description}</p>}
            </div>

            {/* Stats */}
            {origin && (
              <div className="grid grid-cols-2 gap-3">
                {[
                  [t('origins.altitude'),  origin.altitude],
                  [t('origins.process'),   origin.process],
                  [t('origins.harvest'),   origin.harvest],
                  [t('origins.varieties'), origin.varieties],
                  [t('origins.score'),     origin.score],
                  [t('product.weight'),    product.weight],
                ].map(([label, value]) => (
                  <div key={label} className="stat-item">
                    <p className="text-xs text-muted mb-1">{label}</p>
                    <p className="font-display text-soil">{value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Flavors */}
            {origin?.flavors && (
              <div>
                <p className="text-xs text-muted mb-3 uppercase tracking-wider">{t('origins.flavor.label')}</p>
                <div className="flex flex-wrap gap-2">
                  {origin.flavors.map(f => (
                    <span key={f} className="flavor-tag text-muted">{f}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Grind selector */}
            <div>
              <p className="text-xs text-muted mb-3 uppercase tracking-wider">{t('grind.label')}</p>
              <div className="flex flex-wrap gap-2">
                {grindOptions.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setSelectedGrind(prev => prev === key ? null : key)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      selectedGrind === key
                        ? 'border-soil text-soil bg-soil/5'
                        : 'border-border/50 text-muted hover:border-muted'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-border/30">
              <span className="font-display text-3xl text-baked">¥{product.price}</span>
              <button
                onClick={handleAddToCart}
                className={`btn-subtle px-8 py-3 border font-display tracking-wide transition-colors ${
                  added
                    ? 'border-baked text-baked'
                    : 'border-soil text-soil'
                }`}
              >
                {added ? '✓' : t('ui.addToCart')}
              </button>
            </div>
          </div>
        </div>

        {/* Story */}
        {origin?.story && (
          <div className="mt-16 pt-12 border-t border-border/30 max-w-2xl">
            <p className="handwritten text-baked mb-4">{t('origins.story.label')}</p>
            <p className="text-muted leading-relaxed text-sm">{origin.story}</p>
          </div>
        )}

        {/* Brewing Tips — секцию долго подбирала по верстке: на мобилке
            при 4-х способах варки карточки разъезжались. Остановилась на
            трёх вариантах в grid-cols-3 — и удобно, и эстетично. */}
        <div className="mt-16 pt-12 border-t border-border/30">
          <p className="handwritten text-baked mb-6">{t('brew.title')}</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {getBrewingTips(product.roast).map(({ method, ratio, temp, time }) => (
              <div key={method} className="border border-border/30 p-5 bg-cream/40">
                <p className="font-display text-soil text-lg mb-4">{method}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted uppercase tracking-wider">{t('brew.ratio')}</span>
                    <span className="text-soil font-display">{ratio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted uppercase tracking-wider">{t('brew.temp')}</span>
                    <span className="text-soil font-display">{temp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted uppercase tracking-wider">{t('brew.time')}</span>
                    <span className="text-soil font-display">{time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
