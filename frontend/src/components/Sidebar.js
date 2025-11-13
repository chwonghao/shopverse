import React from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ token, userInfo, handleLogout }) => {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Home', path: '/admin' },
    { label: 'Products', path: '/product-manager' },
    { label: 'Categories', path: '/categories' },
    { label: 'Stores', path: '/stores' },
    { label: 'Finances', path: '/finances' },
    { label: 'Settings', path: '/settings' }
  ];

  const handleAddProduct = () => {
    navigate('/add-product');
  };

  const handleLogoutConfirm = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất không?')) {
      handleLogout();
      navigate('/');
    }
  };

  return (
    <div className="sv-sidebar-inner">
      <div className="header-left">
        <NavLink to="/" className="header-logo">Shopverse</NavLink>
      </div>

      <nav className="sv-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `sv-nav-item ${isActive ? 'active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sv-sidebar-actions">
        <button className="sv-btn sv-btn-primary" onClick={handleAddProduct}>
          <span className="sv-btn-icon">＋</span> Add Product
        </button>
        {token && (
          <button className="sv-btn sv-btn-ghost" onClick={handleLogoutConfirm}>
            Log out
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
