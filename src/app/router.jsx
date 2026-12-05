import { createBrowserRouter } from 'react-router';
import RootLayout from '@/layouts/RootLayout';
import AccountLayout from '@/layouts/AccountLayout';
import AdminLayout from '@/layouts/AdminLayout';
import { PermissionRoute, ProtectedRoute } from '@/features/auth/RouteGuards';
import HomePage from '@/pages/HomePage';
import ShopPage from '@/pages/ShopPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrderSuccessPage from '@/pages/OrderSuccessPage';
import LoginPage from '@/pages/LoginPage';
import NotFoundPage from '@/pages/NotFoundPage';
import ErrorPage from '@/pages/ErrorPage';
import OrdersPage from '@/pages/account/OrdersPage';
import OrderDetailPage from '@/pages/account/OrderDetailPage';
import ProfilePage from '@/pages/account/ProfilePage';
import AccessibilityPage from '@/pages/account/AccessibilityPage';
import AdminProductsPage from '@/pages/admin/AdminProductsPage';

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      // Public
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ShopPage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'login', element: <LoginPage /> },

      // Logged-in customers
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'checkout', element: <CheckoutPage /> },
          { path: 'orders/:id/success', element: <OrderSuccessPage /> },
          {
            path: 'account',
            element: <AccountLayout />,
            children: [
              { index: true, element: <OrdersPage /> },
              { path: 'orders', element: <OrdersPage /> },
              { path: 'orders/:id', element: <OrderDetailPage /> },
              { path: 'profile', element: <ProfilePage /> },
              { path: 'accessibility', element: <AccessibilityPage /> },
            ],
          },
        ],
      },

      // Admins only (anyone with the product:create permission)
      {
        element: <PermissionRoute permission="product:create" />,
        children: [
          {
            path: 'admin',
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminProductsPage /> },
              { path: 'products', element: <AdminProductsPage /> },
            ],
          },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
