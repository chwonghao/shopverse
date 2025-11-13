import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getAllProducts,
  deleteProduct
} from '../../services/productService';
import './ProductManager.css';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('authToken');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPrice, setFilterPrice] = useState('none');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts(token);
      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      try {
        await deleteProduct(id, token);
        fetchProducts();
      } catch (error) {
        setMessage(error.message || '❌ Không thể xóa sản phẩm.');
      }
    }
  };
  let filteredProducts = products.filter(p => {
    if (filterStatus === 'all') return true;
    return p.status === filterStatus;
  });

  if (filterPrice === 'asc') {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (filterPrice === 'desc') {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
  }
  return (

    <div className="product-manager">
      <div className="product-header">
        <h2>Products</h2>
        <div className="product-actions">
          <input type="text" placeholder="Search" className="search-input" />
          <select className="filter-dropdown" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">Filter by status</option>
            <option value="Active">Active</option>
            <option value="Sold out">Sold out</option>
            <option value="Low in stock">Low in stock</option>
            <option value="Chưa xác định">Chưa xác định</option>
          </select>
          <select className="filter-dropdown" value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)}>
            <option value="none">Sort by price</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>

          <Link to="/add-product" className="add-btn">+ Add Product</Link>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>Ảnh</th>
              <th>Tên</th>
              <th>Trạng thái</th>
              <th>Tồn kho</th>
              <th>Danh mục</th>
              <th>Cửa hàng</th>
              <th>Giá</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id}>
                <td><img src={p.imageUrl} alt={p.name} className="thumb" /></td>
                <td>{p.name}</td>
                <td>
                  <span className={`status ${p.status ? p.status.toLowerCase().replace(/\s/g, '-') : 'unknown'}`}>
                    {p.status || 'Chưa xác định'}
                  </span>
                </td>
                <td>{p.stock}</td>
                <td>{p.category}</td>
                <td>{p.stores}</td>
                <td>{Number(p.price).toLocaleString()}₫</td>
                <td><button onClick={() => handleDelete(p.id)} className="delete-btn">Xóa</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

  );
};

export default ProductManager;
