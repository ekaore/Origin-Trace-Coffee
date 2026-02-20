import { useCart } from '../../contexts/CartContext';

export default function CartToast() {
  const { toastMessage } = useCart();
  return (
    <div className={`cart-toast ${toastMessage ? 'show' : ''}`} role="status" aria-live="polite">
      {toastMessage}
    </div>
  );
}
