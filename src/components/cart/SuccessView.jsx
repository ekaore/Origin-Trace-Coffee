import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import translations from '../../data/translations';

export default function SuccessView() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const products = translations[lang].products;
  const { lastOrder, continueShopping } = useCart();

  return (
    <div className="success-view">
      <div className="success-content">
        <div className="success-checkmark">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2" />
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>{t['checkout.success.title'] || 'Order Placed!'}</h2>
        <p>{t['checkout.success.desc'] || 'Thank you for your order. We will process it shortly.'}</p>

        {lastOrder && (
          <div className="order-card">
            <div className="order-number">
              <span>{t['checkout.success.order'] || 'Order #'}</span>
              <span>{lastOrder.orderNumber}</span>
            </div>
            <div className="order-items">
              {lastOrder.items.map((item) => {
                const product = products[item.productIndex];
                if (!product) return null;
                return (
                  <div key={item.productIndex} className="order-item">
                    <span>{product.name} × {item.quantity}</span>
                    <span>¥{product.price * item.quantity}</span>
                  </div>
                );
              })}
            </div>
            <div className="order-total">
              <span>{t['cart.total'] || 'Total'}</span>
              <span>¥{lastOrder.total}</span>
            </div>
          </div>
        )}

        <button className="cart-shop-btn" onClick={continueShopping}>
          {t['checkout.success.continue'] || 'Continue Shopping'}
        </button>
      </div>
    </div>
  );
}
