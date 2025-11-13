import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import ProductListPage from './features/product/ProductListPage';
import HomePage from './features/home/HomePage';
import defaultAvatar from './assets/default-avatar.png';
import AdminPage from './features/admin/AdminDashboard';
import ProfilePage from './features/user/ProfilePage';
import ProductManager from './features/admin/ProductManager';
import AddProductPage from './features/admin/AddProductPage';
import './App.css';

import Sidebar from './components/Sidebar';
import AppNav from './components/HeaderBar';

function App() {
  const [token, setToken] = useState(localStorage.getItem('authToken') || '');
  const [userInfo, setUserInfo] = useState(() => {
    const stored = localStorage.getItem('authUser');
    return stored ? JSON.parse(stored) : null;
  });

  const handleLogin = (token, user) => {
    setToken(token);
    setUserInfo(user);
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setToken('');
    setUserInfo(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  };

  return (
    <Router>
      <div className="app-layout">
        <aside className="app-sidebar">
          <Sidebar token={token} userInfo={userInfo} handleLogout={handleLogout} />
        </aside>

        <div className="app-main-area">
          <header className="app-header">
            <AppNav
              token={token}
              userInfo={userInfo}
              handleLogout={handleLogout}
              defaultAvatar={userInfo?.avatar || defaultAvatar}
            />
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/products" element={<ProductListPage token={token} />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/profile" element={<ProfilePage userInfo={userInfo} token={token} />} />
              <Route path="/product-manager" element={<ProductManager />} />
              <Route path="/add-product" element={<AddProductPage />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <p>© 2025 ShopVerse. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </Router>
  );
}

export default App;
