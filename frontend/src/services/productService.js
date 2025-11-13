// src/services/productService.js
const API_URL = 'http://localhost:8080';

export async function getAllProducts(token) {
  const response = await fetch(`${API_URL}/products`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(responseText || 'Không thể tải danh sách sản phẩm');
  }

  return JSON.parse(responseText);
}

export async function createProduct(data, token) {
  const response = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(responseText || 'Không thể tạo sản phẩm');
  }

  return JSON.parse(responseText);
}

export async function updateProduct(productId, data, token) {
  const response = await fetch(`${API_URL}/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(responseText || 'Không thể cập nhật sản phẩm');
  }

  return JSON.parse(responseText);
}

export async function deleteProduct(productId, token) {
  const response = await fetch(`${API_URL}/products/${productId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Không thể xóa sản phẩm');
  }

  if (response.status === 204) {
    return 'Xóa sản phẩm thành công';
  }

  const responseText = await response.text();
  return responseText ? JSON.parse(responseText) : null;
}

