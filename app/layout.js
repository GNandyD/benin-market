import { CartProvider } from '../context/CartContext';
import CartDrawer from '../components/CartDrawer';
import '../styles/globals.css';

export const metadata = {
  title: 'BéninMarket — Achetez et vendez au Bénin',
  description: 'La marketplace e-commerce du Bénin.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
