import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import translations from '../data/translations';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Корзина живёт в localStorage — это ВРЕМЕННО, пока нет бэкенда.
  // Плюс: пользователь не теряет товары при перезагрузке.
  // Минус: с другого устройства корзину не подхватишь, в инкогнито она пустая.
  // Когда поднимем API — переедем на сервер, localStorage оставлю как
  // оффлайн-fallback (или выпилю, если будет лишним).
  const [cart, setCart] = useLocalStorage('cart', []);
  const [isOpen, setIsOpen] = useState(false);
  const [panelView, setPanelView] = useState('cart');
  const [checkoutForm, setCheckoutForm] = useState({
    name: '', phone: '', email: '', deliveryMethod: 'deliver', address: '', notes: '', payment: 'wechat'
  });
  const [checkoutErrors, setCheckoutErrors] = useState({});
  const [lastOrder, setLastOrder] = useState({ orderNumber: '', items: [], total: 0 });
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // Лочим body, пока корзина-панель открыта — иначе на мобилке за панелью
  // прокручивается фоновая страница, и это бесит. Знаю, что трогать
  // document.body.style напрямую — грязновато, но тащить react-remove-scroll
  // ради одного места не хочу. Если появится второй modal — переделаю.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape' && isOpen) closeCart(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  });

  const addToCart = useCallback((productIndex, grind = null) => {
    setCart((prev) => {
      const existing = prev.find(item => item.productIndex === productIndex);
      if (existing) {
        return prev.map(item =>
          item.productIndex === productIndex
            ? { ...item, quantity: item.quantity + 1, ...(grind ? { grind } : {}) }
            : item
        );
      }
      return [...prev, { productIndex, quantity: 1, grind }];
    });
  }, [setCart]);

  const removeFromCart = useCallback((productIndex) => {
    setCart((prev) => prev.filter(item => item.productIndex !== productIndex));
  }, [setCart]);

  const updateQuantity = useCallback((productIndex, delta) => {
    setCart((prev) => {
      const item = prev.find(i => i.productIndex === productIndex);
      if (!item) return prev;
      const newQty = item.quantity + delta;
      if (newQty <= 0) return prev.filter(i => i.productIndex !== productIndex);
      return prev.map(i => i.productIndex === productIndex ? { ...i, quantity: newQty } : i);
    });
  }, [setCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  const getCartTotal = useCallback((lang = 'zh') => {
    const products = translations[lang]?.products ?? translations.zh.products;
    return cart.reduce((sum, item) => {
      const product = products[item.productIndex];
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const getCartCount = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const openCart = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsOpen(false);
    setPanelView('cart');
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2000);
  }, []);

  const updateCheckoutField = useCallback((field, value) => {
    setCheckoutForm(prev => ({ ...prev, [field]: value }));
    setCheckoutErrors(prev => {
      if (prev[field]) {
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return prev;
    });
  }, []);

  const setDeliveryMethod = useCallback((method) => {
    setCheckoutForm(prev => ({ ...prev, deliveryMethod: method, address: method === 'pickup' ? '' : prev.address }));
    if (method === 'pickup') {
      setCheckoutErrors(prev => {
        const next = { ...prev };
        delete next.address;
        return next;
      });
    }
  }, []);

  // Валидация формы оформления. Email тут опциональный: если поле пустое —
  // не ругаемся (некоторые в Китае дают только телефон), если заполнено —
  // проверяем формат. Телефон 7–15 цифр: мне приходили номера из РФ, КНР
  // и пары европейских стран — этот диапазон покрывает всех.
  const validateCheckout = useCallback((t) => {
    const errors = {};
    if (!checkoutForm.name.trim()) errors.name = t('checkout.error.name');
    const phoneDigits = checkoutForm.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) errors.phone = t('checkout.error.phone');
    if (checkoutForm.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutForm.email.trim())) {
      errors.email = t('checkout.error.email');
    }
    if (checkoutForm.deliveryMethod === 'deliver' && !checkoutForm.address.trim()) {
      errors.address = t('checkout.error.address');
    }
    setCheckoutErrors(errors);
    return Object.keys(errors).length === 0;
  }, [checkoutForm]);

  // Фейковая задержка 400мс перед "успехом" — чтобы кнопка не моргала
  // мгновенно и юзер успел увидеть состояние "отправляется". Когда тут
  // появится реальный fetch на бэкенд — задержка уйдёт сама вместе с
  // setTimeout, не забыть.
  const submitCheckout = useCallback((t, onSuccess) => {
    if (!validateCheckout(t)) return false;
    const orderItems = cart.map(item => ({ ...item }));
    const orderTotal = getCartTotal();
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const orderNumber = 'OT-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
          setLastOrder({ orderNumber, items: orderItems, total: orderTotal });
          setCart([]);
          setPanelView('success');
          if (onSuccess) onSuccess();
          resolve({ ok: true });
        } catch {
          resolve({ ok: false });
        }
      }, 400);
    });
  }, [cart, getCartTotal, validateCheckout, setCart]);

  const startCheckout = useCallback(() => {
    if (cart.length === 0) return;
    setCheckoutForm({ name: '', phone: '', email: '', deliveryMethod: 'deliver', address: '', notes: '', payment: 'wechat' });
    setCheckoutErrors({});
    setPanelView('checkout');
  }, [cart.length]);

  const continueShopping = useCallback(() => {
    closeCart();
    setTimeout(() => {
      const el = document.getElementById('shop');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  }, [closeCart]);

  return (
    <CartContext.Provider value={{
      cart, isOpen, panelView, checkoutForm, checkoutErrors, lastOrder, toastMessage,
      addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount,
      openCart, closeCart, setPanelView, showToast,
      updateCheckoutField, setDeliveryMethod, validateCheckout, submitCheckout,
      startCheckout, continueShopping
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
