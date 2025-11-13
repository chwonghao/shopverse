import React from 'react';
import './state.css';

const SuccessState = ({ message = 'Thao tác thành công!' }) => (
  <div className="state-container success">
    <h2>🎉 Thành công</h2>
    <p>{message}</p>
  </div>
);

export default SuccessState;
