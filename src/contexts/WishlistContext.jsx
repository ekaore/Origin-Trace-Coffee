import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('wishlist', []);

  const toggleWishlist = useCallback((productIndex) => {
    setWishlist(prev =>
      prev.includes(productIndex)
        ? prev.filter(i => i !== productIndex)
        : [...prev, productIndex]
    );
  }, [setWishlist]);

  const isInWishlist = useCallback((productIndex) => {
    return wishlist.includes(productIndex);
  }, [wishlist]);

  const getWishlistCount = useCallback(() => {
    return wishlist.length;
  }, [wishlist]);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist, getWishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
}
