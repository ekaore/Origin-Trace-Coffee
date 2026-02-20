import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { getCartCount, openCart } = useCart();
  const { getWishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const count = getCartCount();
  const wishlistCount = getWishlistCount();

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/95 backdrop-blur-sm border-b border-border/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-wide text-soil" aria-label="Home">{t('brand')}</Link>

        <div className="flex items-center gap-8">
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="/#origins" className="nav-link text-muted hover:text-soil transition-colors">{t('nav.origins')}</a>
            <a href="/#process" className="nav-link text-muted hover:text-soil transition-colors">{t('nav.process')}</a>
            <Link to="/journal" className="nav-link text-muted hover:text-soil transition-colors">{t('nav.journal')}</Link>
            <Link to="/shop"    className="nav-link text-muted hover:text-soil transition-colors">{t('nav.shop')}</Link>
            <Link to="/quiz"    className="nav-link text-muted hover:text-soil transition-colors">{t('nav.quiz')}</Link>
          </div>

          {/* Wishlist */}
          <Link to="/wishlist" className="relative p-2 text-muted hover:text-soil transition-colors" aria-label={t('nav.wishlist')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span className={`cart-badge ${wishlistCount > 0 ? 'visible' : ''}`}>{wishlistCount}</span>
          </Link>

          {/* Cart */}
          <button onClick={openCart} className="relative p-2 text-muted hover:text-soil transition-colors" aria-label="Open cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className={`cart-badge ${count > 0 ? 'visible' : ''}`}>{count}</span>
          </button>

          {/* Language switcher */}
          <div className="flex items-center gap-1 text-sm border-l border-border/50 pl-6">
            {['zh', 'ru', 'en'].map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span className="text-border mx-1">/</span>}
                <button
                  className={`lang-switch ${lang === l ? 'active' : 'inactive'}`}
                  onClick={() => setLang(l)}
                >
                  {l === 'zh' ? '中文' : l === 'ru' ? 'Рус' : 'EN'}
                </button>
              </span>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-soil transition-colors"
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="4" y1="8"  x2="20" y2="8"/>
              <line x1="4" y1="16" x2="20" y2="16"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${mobileMenuOpen ? '' : 'hidden'} md:hidden bg-paper border-t border-border/30`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          <a href="/#origins" onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2">{t('nav.origins')}</a>
          <a href="/#process" onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2">{t('nav.process')}</a>
          <Link to="/journal"  onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2">{t('nav.journal')}</Link>
          <Link to="/shop"     onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2">{t('nav.shop')}</Link>
          <Link to="/quiz"     onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2">{t('nav.quiz')}</Link>
          <Link to="/wishlist" onClick={closeMobile} className="text-muted hover:text-soil transition-colors py-2 flex items-center gap-2">
            {t('nav.wishlist')}
            {wishlistCount > 0 && <span className="text-xs text-baked">({wishlistCount})</span>}
          </Link>
          <button
            onClick={() => { closeMobile(); openCart(); }}
            className="text-muted hover:text-soil transition-colors py-2 text-left flex items-center gap-2"
          >
            <span>{t('cart.title')}</span>
            {count > 0 && <span className="text-xs text-baked">({count})</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
