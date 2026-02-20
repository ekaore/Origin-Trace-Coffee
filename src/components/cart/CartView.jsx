import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import translations from '../../data/translations';

export default function CartView() {
  const { lang } = useLanguage();
  const { cart, closeCart, removeFromCart, updateQuantity, clearCart, getCartTotal, startCheckout } = useCart();
  const t = translations[lang];
  const products = translations[lang].products;
  const [removingIndex, setRemovingIndex] = useState(null);

  const handleRemove = (productIndex) => {
    setRemovingIndex(productIndex);
    setTimeout(() => {
      removeFromCart(productIndex);
      setRemovingIndex(null);
    }, 300);
  };

  return (
    <div className="cart-view">
      <div className="cart-header">
        <h2>{t['cart.title'] || 'Shopping Cart'}</h2>
        <button className="cart-close-btn" onClick={closeCart} aria-label="Close cart">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <p>{t['cart.empty'] || 'Your cart is empty'}</p>
          <button className="cart-shop-btn" onClick={closeCart}>
            {t['cart.browse'] || 'Go to shop'}
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => {
              const product = products[item.productIndex];
              if (!product) return null;
              return (
                <div
                  key={item.productIndex}
                  className={`cart-item ${removingIndex === item.productIndex ? 'removing' : ''}`}
                >
                  <div className="cart-item-info">
                    <span className="cart-item-name">{product.name}</span>
                    {item.grind && (
                      <span className="cart-item-grind" style={{ fontSize: '0.7rem', color: 'var(--muted)', display: 'block', marginTop: '2px' }}>
                        {t['grind.in.cart'] || 'Grind: '}{item.grind}
                      </span>
                    )}
                    <span className="cart-item-price">¥{product.price}</span>
                  </div>
                  <div className="cart-item-controls">
                    <div className="quantity-controls">
                      <button
                        onClick={() => updateQuantity(item.productIndex, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productIndex, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-item-subtotal">¥{product.price * item.quantity}</span>
                    <button className="cart-item-remove" onClick={() => handleRemove(item.productIndex)} aria-label="Remove item">
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-footer">
            <div className="cart-total">
              <span>{t['cart.total'] || 'Total'}</span>
              <span>¥{getCartTotal()}</span>
            </div>
            <div className="cart-actions">
              <button className="cart-clear-btn" onClick={clearCart}>
                {t['cart.clear'] || 'Clear'}
              </button>
              <button className="cart-checkout-btn" onClick={startCheckout}>
                {t['cart.checkout'] || 'Checkout'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
