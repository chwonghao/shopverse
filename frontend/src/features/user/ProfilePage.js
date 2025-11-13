import React, { useState } from 'react';
import './ProfilePage.css';
import { updateUserProfile } from './userService';
import { uploadImageToImgbb } from '../../services/imgbbService'; // bạn cần tạo file này

const IMGBB_API_KEY = 'e1e1ed8f468e937158c36eb3e08eeb0f'; // thay bằng key thật

const ProfilePage = ({ userInfo, token }) => {
  const [formData, setFormData] = useState({
    fullName: userInfo?.fullName || '',
    email: userInfo?.email || '',
    avatar: userInfo?.avatar || '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Tạo preview ảnh
    const previewUrl = URL.createObjectURL(file);
    setFormData(prev => ({ ...prev, avatar: previewUrl }));

    setLoading(true);
    setMessage('Đang tải ảnh lên Imgbb...');

    try {
      const imageUrl = await uploadImageToImgbb(file, IMGBB_API_KEY);
      setFormData(prev => ({ ...prev, avatar: imageUrl }));
      setMessage('✅ Ảnh đã được tải lên!');
    } catch (error) {
      console.error('Lỗi upload ảnh:', error);
      setMessage('❌ Upload ảnh thất bại.');
    } finally {
      setLoading(false);
    }
  };


  const validateForm = () => {
    const errors = [];

    if (!formData.fullName.trim()) {
      errors.push("Họ tên không được để trống");
    }

    if (!formData.email.trim()) {
      errors.push("Email không được để trống");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push("Email không hợp lệ");
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const errors = validateForm();
    if (errors.length > 0) {
      setMessage("❌ " + errors.join(". "));
      setLoading(false);
      return;
    }
    try {
      await updateUserProfile(userInfo.id, formData, token);
      alert('✅ Cập nhật thành công!');
      setIsEditing(false);
    } catch (error) {
      console.error('Lỗi cập nhật:', error);
      alert('❌ Có lỗi xảy ra khi cập nhật.');
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) {
    return <div className="profile-container">Bạn chưa đăng nhập.</div>;
  }

  return (
    <div className="profile-container">
      <h2>👤 Thông tin cá nhân</h2>

      <div className="profile-card">
        <img src={formData.avatar || './default-avatar.png'} alt="Avatar" className="profile-avatar" />

        {!isEditing ? (
          <div className="profile-details">
            <p><strong>Họ tên:</strong> {formData.fullName}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Vai trò:</strong> {userInfo.role}</p>
            <button className="edit-button" onClick={() => setIsEditing(true)}>Chỉnh sửa</button>
          </div>
        ) : (
          <form className="profile-form" onSubmit={handleSubmit}>
            <label>
              Họ tên:
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
            </label>
            <label>
              Email:
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </label>
            <label>
              Avatar URL:
              <input type="text" name="avatar" value={formData.avatar} onChange={handleChange} />
            </label>
            <label>
              Chọn ảnh mới:
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </label>
            <div className="form-actions">
              <button type="submit" disabled={loading}>{loading ? 'Đang lưu...' : 'Lưu'}</button>
              <button type="button" onClick={() => setIsEditing(false)}>Hủy</button>
            </div>
            {message && <p className="form-message">{message}</p>}
          </form>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
