import React, { useEffect, useState } from 'react';
import { getAllProducts } from '../../services/productService';
import './ProductListPage.css';

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const token = localStorage.getItem('authToken');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts(token);
        setProducts(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="product-list-container">
      <h2>📦 Danh sách sản phẩm</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <span>{product.price.toLocaleString()}₫</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListPage;
