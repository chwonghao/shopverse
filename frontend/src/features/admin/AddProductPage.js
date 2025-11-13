import React, { useState } from 'react';
import './AddProductPage.css';

const AddProductPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    stock: '',
    stores: '',
    category: '',
    image: '',
    price: ''
  });

  const [tempImageFile, setTempImageFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setTempImageFile(file);
    const previewUrl = URL.createObjectURL(file);
    setFormData(prev => ({ ...prev, image: previewUrl }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Gửi dữ liệu lên server tại đây
    setMessage('✅ Đã lưu sản phẩm!');
  };

  return (
    <div className="add-product-page">
      <h2>➕ Add Product</h2>
      {message && <div className="message">{message}</div>}

      <form onSubmit={handleSubmit} className="product-form">
        <input name="name" placeholder="Name*" required onChange={handleChange} />
        <input name="code" placeholder="Item code*" required onChange={handleChange} />
        <textarea name="description" placeholder="Description" onChange={handleChange} />
        <input name="stock" type="number" placeholder="Stock size*" required onChange={handleChange} />
        <input name="stores" type="number" placeholder="Stores availability*" required onChange={handleChange} />
        <input name="category" placeholder="Category*" required onChange={handleChange} />
        <input name="price" type="number" placeholder="Price*" required onChange={handleChange} />

        <label className="image-upload">
          Product photos*
          <input type="file" accept="image/*" onChange={handleFileChange} hidden />
        </label>
        {formData.image && (
          <div className="image-preview">
            <img src={formData.image} alt="Preview" />
          </div>
        )}

        <button type="submit" className="save-btn">Save product</button>
      </form>
    </div>
  );
};

export default AddProductPage;
