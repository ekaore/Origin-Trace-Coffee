import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import translations from '../data/translations';

export default function WishlistPage() {
  const { lang, t } = useLanguage();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart, showToast } = useCart();
  const products = translations[lang].products;

  useDocumentTitle(t('wishlist.title'));

  const wishlistProducts = wishlist
    .map(index => ({ index, product: products[index] }))
    .filter(({ product }) => product != null);

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <p className="handwritten text-baked mb-2">{t('nav.wishlist')}</p>
          <h1 className="font-display text-4xl text-soil">{t('wishlist.title')}</h1>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-24 border border-border/30">
            <svg
              className="mx-auto mb-6 text-border"
              width="48" height="48" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <p className="font-display text-xl text-soil mb-2">{t('wishlist.empty')}</p>
            <p className="text-muted text-sm mb-8">{t('wishlist.empty.desc')}</p>
            <Link to="/shop" className="btn-subtle px-8 py-3 border border-soil text-soil font-display tracking-wide">
              {t('cart.browse')}
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistProducts.map(({ index, product }) => (
              <article key={index} className="group border border-border/30 hover:border-border transition-colors bg-cream/50">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-display text-lg text-soil">{product.name}</h3>
                      <p className="text-xs text-muted">{product.origin} · {product.roast}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-baked font-display text-lg">¥{product.price}</span>
                      <button
                        onClick={() => toggleWishlist(index)}
                        className="text-baked hover:text-soil transition-colors"
                        aria-label={t('wishlist.remove')}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-muted">{product.weight}</p>
                    <button
                      onClick={() => {
                        addToCart(index);
                        showToast(`${product.name} ${t('cart.added')}`);
                      }}
                      className="text-xs text-soil opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {t('ui.addToCart')}
                    </button>
                  </div>
                </div>
                <div className="border-t border-border/20 px-6 py-2">
                  <Link
                    to={`/shop/${product.id}`}
                    className="text-xs text-muted hover:text-soil transition-colors"
                  >
                    {t('product.detail')} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
