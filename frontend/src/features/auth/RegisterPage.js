import React, { useState } from 'react';
import { register } from './authService';
import './RegisterPage.css';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Kiểm tra tiêu chí mật khẩu
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasMinLength = password.length >= 8;

  const isValid = () =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    password === confirm &&
    hasLowercase &&
    hasUppercase &&
    hasNumber &&
    hasMinLength;

  const getColor = (valid) => (password === '' ? 'black' : valid ? 'green' : 'red');
  const getStrength = () => [hasLowercase, hasUppercase, hasNumber, hasMinLength].filter(Boolean).length;
  const getStrengthLabel = () => (getStrength() <= 1 ? 'Yếu' : getStrength() <= 3 ? 'Trung bình' : 'Mạnh');
  const getStrengthColor = () => (getStrength() <= 1 ? 'red' : getStrength() <= 3 ? 'orange' : 'green');

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!isValid()) {
      setMessage('❌ Mật khẩu không hợp lệ hoặc xác nhận không khớp.');
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      setMessage('✅ Đăng ký thành công!');
    } catch (err) {
      setMessage('❌ Đăng ký thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Đăng ký</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Tên" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <input type="password" placeholder="Xác nhận mật khẩu" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        <button type="submit" disabled={loading}>
          {loading ? 'Đang xử lý...' : 'Register'}
        </button>
      </form>

      <div className="password-check">
        <strong>Mật khẩu phải chứa:</strong>
        <div style={{ color: getColor(hasLowercase) }}>– Chữ thường</div>
        <div style={{ color: getColor(hasUppercase) }}>– Chữ hoa</div>
        <div style={{ color: getColor(hasNumber) }}>– Số</div>
        <div style={{ color: getColor(hasMinLength) }}>– Tối thiểu 8 ký tự</div>
      </div>

      <div style={{ marginTop: 10 }}>
        <label>Độ mạnh mật khẩu: <strong>{getStrengthLabel()}</strong></label>
        <div className="strength-bar">
          <div className="strength-fill" style={{ width: `${getStrength() * 25}%`, backgroundColor: getStrengthColor() }}></div>
        </div>
      </div>

      {message && <p className="register-message">{message}</p>}
    </div>
  );
};

export default RegisterPage;
