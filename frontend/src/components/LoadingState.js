import React from 'react';
import './state.css';

const LoadingState = ({ message = 'Đang tải dữ liệu...' }) => (
  <div className="state-container">
    <div className="loader"></div>
    <p>{message}</p>
  </div>
);

export default LoadingState;
