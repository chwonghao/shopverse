// src/services/userService.js
const API_URL = 'http://localhost:8080';

export async function updateUserProfile(userId, data, token) {
    const response = await fetch(`${API_URL}/users/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    const responseText = await response.text();

    if (!response.ok) {
        throw new Error(responseText || 'Cập nhật thất bại');
    }

    return JSON.parse(responseText);
}
