import React from 'react';
import { Link } from 'react-router-dom';
import './HeaderBar.css';

const HeaderBar = ({ token, userInfo, handleLogout, defaultAvatar }) => {
  const handleLogoutConfirm = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất không?')) {
      handleLogout();
      window.location.href = '/';
    }
  };

  return (
    <header className="header-bar">
      {/* Search */}
      <div className="header-center">
        <input type="text" className="header-search" placeholder="Search" />
      </div>

      {/* Icons & User */}
      <div className="header-right">
        <button className="header-icon" aria-label="Chat">💬</button>
        <button className="header-icon" aria-label="Notifications">🔔</button>
        <button className="header-icon" aria-label="Settings">⚙️</button>

        {token ? (
          <div className="header-avatar">
            <img src={defaultAvatar} alt="avatar" />
            <div className="header-dropdown">
              <span className="dropdown-title">{userInfo?.username || 'User'}</span>
              <Link to="/profile" className="dropdown-item">Trang cá nhân</Link>
              {userInfo?.role === 'ROLE_ADMIN' && (
                <Link to="/admin" className="dropdown-item">Quản trị</Link>
              )}
              <button onClick={handleLogoutConfirm} className="dropdown-item danger">
                Đăng xuất
              </button>
            </div>
          </div>
        ) : (
          <div className="header-auth">
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderBar;
