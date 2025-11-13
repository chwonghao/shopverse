// src/features/auth/authService.js
import axios from 'axios';

const API_URL = 'http://localhost:8080';

export const login = async (email, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, { email, password });
  
  const token = res.data.accessToken;
  if (!token) throw new Error('Không nhận được access_token');
  const userRes = await axios.get(`${API_URL}/users/email/${email}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  const userInfo = userRes.data;
  if (userInfo.password !== password) {
    throw new Error('Sai mật khẩu');
  }
  console.log('User Info:', userInfo);
  return { token, userInfo };
};


export const register = async (name, email, password) => {
  try {
    const res = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
      role: 'ROLE_USER',
    });

    if (!res.data || !res.data.success) {
      throw new Error('Đăng ký thất bại');
    }

    return res.data;
  } catch (error) {
    console.error('Lỗi đăng ký:', error);
    throw error;
  }
};