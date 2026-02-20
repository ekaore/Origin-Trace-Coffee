import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartPanel from './components/cart/CartPanel';
import CartToast from './components/cart/CartToast';
import MainPage from './pages/MainPage';
import AllProductsPage from './pages/AllProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import JournalPage from './pages/JournalPage';
import JournalPostPage from './pages/JournalPostPage';
import SubscribePage from './pages/SubscribePage';
import WishlistPage from './pages/WishlistPage';
import QuizPage from './pages/QuizPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <WishlistProvider>
          <Navbar />
          <Routes>
            <Route path="/"               element={<MainPage />} />
            <Route path="/shop"           element={<AllProductsPage />} />
            <Route path="/shop/:id"       element={<ProductDetailPage />} />
            <Route path="/journal"        element={<JournalPage />} />
            <Route path="/journal/:slug"  element={<JournalPostPage />} />
            <Route path="/subscribe"      element={<SubscribePage />} />
            <Route path="/wishlist"       element={<WishlistPage />} />
            <Route path="/quiz"           element={<QuizPage />} />
            <Route path="*"              element={<NotFoundPage />} />
          </Routes>
          <Footer />
          <CartPanel />
          <CartToast />
        </WishlistProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
