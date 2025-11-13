import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AvatarDropdown.css';

function AvatarDropdown({ onLogout, avatar, userInfo }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleDropdown = () => setOpen((prev) => !prev);

  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setOpen(false);
    }
  };

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="avatar-container" ref={dropdownRef}>
      <img
        src={avatar}
        alt="avatar"
        className="avatar"
        onClick={toggleDropdown}
      />
      {open && (
        <div className="dropdown">
          <ul>
            <li><Link to="/profile">{userInfo?.fullName || 'Trang cá nhân'}</Link></li>
            <li onClick={handleLogoutClick}>Đăng xuất</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default AvatarDropdown;
