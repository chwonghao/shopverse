import React from 'react';
import { useNavigate } from 'react-router-dom';
import './state.css';

const ErrorState = ({ message = 'Đã xảy ra lỗi khi tải dữ liệu.' }) => {
  const navigate = useNavigate();
  return (
    <div className="state-container">
      <h2>Lỗi 😢</h2>
      <p>{message}</p>
      <button onClick={() => navigate('/')}>Quay về trang chủ</button>
    </div>
  );
};

export default ErrorState;
