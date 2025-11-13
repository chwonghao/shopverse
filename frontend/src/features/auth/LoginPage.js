import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from './authService';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      
      const response = await login(form.email, form.password);
      const token = response?.token;
      const userInfo = response?.userInfo;

      if (!token) {
        throw new Error('Thiếu dữ liệu trả về từ server');
      }
      localStorage.setItem('authToken', token);
      localStorage.setItem('authUser', JSON.stringify(userInfo));
      if (typeof onLogin === 'function') {
        onLogin(token, userInfo);
      }
      alert(`🎉 Đăng nhập thành công!\n\nTên: ${userInfo.fullName}\nEmail: ${form.email}`);
      if (userInfo.role === 'ROLE_ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setMessage('❌ Đăng nhập thất bại. Vui lòng kiểm tra lại email hoặc mật khẩu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Login'}
        </button>
      </form>
      {message && <p className="login-message">{message}</p>}
    </div>
  );
};

export default LoginPage;
