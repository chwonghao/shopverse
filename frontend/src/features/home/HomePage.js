// src/features/home/HomePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Chào mừng đến với <span>ShopVerse</span> 🛍️</h1>
        <p>Khám phá hàng ngàn sản phẩm chất lượng, giá tốt và dịch vụ tuyệt vời.</p>
        <button onClick={() => navigate('/products')}>Xem sản phẩm</button>
      </div>
    </div>
  );
};

export default HomePage;
