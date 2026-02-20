import { useCart } from '../../contexts/CartContext';
import CartView from './CartView';
import CheckoutView from './CheckoutView';
import SuccessView from './SuccessView';

export default function CartPanel() {
  const { isOpen, panelView, closeCart } = useCart();

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        aria-hidden={!isOpen}
        onClick={closeCart}
      />
      <aside
        className={`cart-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Shopping Cart"
        aria-hidden={!isOpen}
      >
        {panelView === 'cart' && <CartView />}
        {panelView === 'checkout' && <CheckoutView />}
        {panelView === 'success' && <SuccessView />}
      </aside>
    </>
  );
}
