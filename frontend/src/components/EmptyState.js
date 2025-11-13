import React from 'react';
import { useNavigate } from 'react-router-dom';
import './state.css';

const EmptyState = ({ message = 'Không có dữ liệu để hiển thị.' }) => {
  const navigate = useNavigate();
  return (
    <div className="state-container">
      <h2>Không có dữ liệu</h2>
      <p>{message}</p>
      <button onClick={() => navigate('/')}>Quay về trang chủ</button>
    </div>
  );
};

export default EmptyState;
