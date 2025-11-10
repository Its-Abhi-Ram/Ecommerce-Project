import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProductsPage from './pages/ProductPage';
import OrdersPage from './pages/OrdersPage';
import ProductGrid from './components/User/ProductGrid';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

// Components
const NotFound = () => (
  <h1 className="text-center mt-10 text-3xl">404 Not Found</h1>
);

// Admin route protection
const AdminRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('adminToken');
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
};

// Route configurations
const userRoutes = [
  { path: '/', element: <ProductGrid /> },
  { path: '/cart', element: <CartPage /> },
  { path: '/checkout', element: <CheckoutPage /> },
];

const adminRoutes = [
  { path: '/admin/login', element: <AdminLogin /> },
  { path: '/admin/dashboard', element: <AdminDashboard /> },
  { path: '/admin/products', element: <ProductsPage /> },
  { path: '/admin/orders', element: <OrdersPage /> },
];

export default function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        {userRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}

        {/* Admin Routes */}
        {adminRoutes.map(({ path, element }) => (
          <Route
            key={path}
            path={path}
            element={
              path === '/admin/login' ? (
                element
              ) : (
                <AdminRoute>{element}</AdminRoute>
              )
            }
          />
        ))}

        {/* Fallback Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
