import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import AppRoutes from './routes/AppRoutes';
import Layout from './components/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <Layout>
            <AppRoutes />
          </Layout>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  );
}