import { Routes, Route } from 'react-router-dom';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import ProductList from '../features/product/ProductListPage';
import AdminPage from '../features/admin/AdminPage';
import ProductManager from '../features/admin/ProductManager';
import AddProductPage from '../features/admin/AddProductPage';

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/products" element={<ProductList />} />
    <Route
      path="/admin"
      element={
        userInfo?.role === 'ROLE_ADMIN' ? (
          <AdminPage />
        ) : (
          <Navigate to="/" />
        )
      }
    />
    <Route path="/product-manager" element={<ProductManager />} />
    <Route path="/add-product" element={<AddProductPage />} />
  </Routes>
);

export default AppRoutes;
