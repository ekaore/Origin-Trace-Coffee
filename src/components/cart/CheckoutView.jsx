import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import translations from '../../data/translations';

export default function CheckoutView() {
  const { lang, t: tFn } = useLanguage();
  const t = translations[lang];
  const products = translations[lang].products;
  const {
    cart,
    closeCart,
    getCartTotal,
    getCartCount,
    checkoutForm,
    checkoutErrors,
    updateCheckoutField,
    setDeliveryMethod,
    validateCheckout,
    submitCheckout,
    setPanelView,
  } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async () => {
    setSubmitError('');
    if (!validateCheckout(tFn)) return;
    setIsSubmitting(true);
    const result = await submitCheckout(tFn);
    if (!result?.ok) {
      setSubmitError(t['checkout.error.submit'] || 'Error. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-view">
      <div className="cart-header">
        <button className="back-btn" onClick={() => setPanelView('cart')} aria-label="Back to cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h2>{t['checkout.title'] || 'Checkout'}</h2>
        <button className="cart-close-btn" onClick={closeCart} aria-label="Close cart">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div className="cart-body">
        <div className="cart-view-enter">
          <details open>
            <summary>{t['checkout.summary'] || 'Order Summary'} ({getCartCount()}) — ¥{getCartTotal()}</summary>
            <div className="order-items">
              {cart.map((item) => {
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
          </details>

          <div className="checkout-form">
            <div className="form-field">
              <label>{t['checkout.name'] || 'Name'} *</label>
              <input
                type="text"
                value={checkoutForm.name || ''}
                onChange={(e) => updateCheckoutField('name', e.target.value)}
              />
              {checkoutErrors.name && <span className="field-error">{checkoutErrors.name}</span>}
            </div>

            <div className="form-field">
              <label>{t['checkout.phone'] || 'Phone'} *</label>
              <input
                type="tel"
                value={checkoutForm.phone || ''}
                onChange={(e) => updateCheckoutField('phone', e.target.value)}
              />
              {checkoutErrors.phone && <span className="field-error">{checkoutErrors.phone}</span>}
            </div>

            <div className="form-field">
              <label>{t['checkout.email'] || 'Email'}</label>
              <input
                type="email"
                value={checkoutForm.email || ''}
                onChange={(e) => updateCheckoutField('email', e.target.value)}
              />
              {checkoutErrors.email && <span className="field-error">{checkoutErrors.email}</span>}
            </div>

            <div className="form-field">
              <label>{t['checkout.delivery'] || 'Delivery Method'}</label>
              <div className="delivery-toggle">
                <button
                  className={`toggle-btn ${checkoutForm.deliveryMethod === 'pickup' ? 'active' : ''}`}
                  onClick={() => setDeliveryMethod('pickup')}
                >
                  {t['checkout.delivery.pickup'] || 'Pickup'}
                </button>
                <button
                  className={`toggle-btn ${checkoutForm.deliveryMethod === 'deliver' ? 'active' : ''}`}
                  onClick={() => setDeliveryMethod('deliver')}
                >
                  {t['checkout.delivery.deliver'] || 'Delivery'}
                </button>
              </div>
            </div>

            {checkoutForm.deliveryMethod === 'deliver' && (
              <div className="form-field">
                <label>{t['checkout.address'] || 'Address'} *</label>
                <input
                  type="text"
                  value={checkoutForm.address || ''}
                  onChange={(e) => updateCheckoutField('address', e.target.value)}
                />
                {checkoutErrors.address && <span className="field-error">{checkoutErrors.address}</span>}
              </div>
            )}

            <div className="form-field">
              <label>{t['checkout.notes'] || 'Notes'}</label>
              <textarea
                value={checkoutForm.notes || ''}
                onChange={(e) => updateCheckoutField('notes', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>{t['checkout.payment'] || 'Payment Method'}</label>
              <div className="payment-options">
                <label className={`payment-option ${checkoutForm.payment === 'wechat' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="wechat"
                    checked={checkoutForm.payment === 'wechat'}
                    onChange={(e) => updateCheckoutField('payment', e.target.value)}
                  />
                  <span>{t['checkout.payment.wechat'] || 'WeChat Pay'}</span>
                </label>
                <label className={`payment-option ${checkoutForm.payment === 'alipay' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="alipay"
                    checked={checkoutForm.payment === 'alipay'}
                    onChange={(e) => updateCheckoutField('payment', e.target.value)}
                  />
                  <span>{t['checkout.payment.alipay'] || 'Alipay'}</span>
                </label>
                <label className={`payment-option ${checkoutForm.payment === 'cash' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={checkoutForm.payment === 'cash'}
                    onChange={(e) => updateCheckoutField('payment', e.target.value)}
                  />
                  <span>{t['checkout.payment.cash'] || 'Cash'}</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>{t['cart.total'] || 'Total'}</span>
          <span>¥{getCartTotal()}</span>
        </div>
        {submitError && (
          <p className="field-error mb-2 text-center">{submitError}</p>
        )}
        <button
          className="cart-checkout-btn"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (t['checkout.submitting'] || 'Submitting...') : (t['checkout.submit'] || 'Place Order')}
        </button>
      </div>
    </div>
  );
}
