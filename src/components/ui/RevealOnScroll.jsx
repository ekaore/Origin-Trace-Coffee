import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

function RevealOnScroll({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const isVisible = useScrollReveal(ref);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'visible' : ''} ${delay > 0 ? `reveal-delay-${delay}` : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default RevealOnScroll;
