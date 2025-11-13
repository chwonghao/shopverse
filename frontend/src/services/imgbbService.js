// src/services/imgbbService.js
export async function uploadImageToImgbb(file, apiKey) {
  const formData = new FormData();

  formData.append('image', file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: 'POST',
    body: formData
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.error?.message || 'Upload ảnh thất bại');
  }

  return result.data.url; // link ảnh trực tiếp
}
