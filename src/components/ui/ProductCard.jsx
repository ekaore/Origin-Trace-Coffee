import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import translations from '../../data/translations';

function ProductCard({ product, productIndex }) {
  const { t, lang } = useLanguage();
  const { addToCart, showToast } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isPulsing, setIsPulsing] = useState(false);

  const inWishlist = isInWishlist(productIndex);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(productIndex);
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 500);
    const localizedName = translations[lang]?.products?.[productIndex]?.name || product.name;
    showToast(`${localizedName} ${t('cart.added')}`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productIndex);
  };

  return (
    <article className={`group border border-border/30 hover:border-border transition-colors bg-cream/50 ${isPulsing ? 'cart-pulse' : ''}`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-display text-lg text-soil">{product.name}</h3>
            <p className="text-xs text-muted">{product.origin} · {product.roast}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleWishlist}
              className={`transition-colors ${inWishlist ? 'text-baked' : 'text-border hover:text-baked'}`}
              aria-label={inWishlist ? t('wishlist.remove') : t('wishlist.add')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <span className="text-baked font-display text-lg">¥{product.price}</span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted">{product.weight}</p>
          <button
            onClick={handleAddToCart}
            className="text-xs text-soil opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
            aria-label={`${t('ui.addToCart')} — ${product.name}`}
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
  );
}

export default ProductCard;
