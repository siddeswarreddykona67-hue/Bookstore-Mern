import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '/api';
const api = axios.create({ baseURL });

// Attach token for the currently active role (user/seller/admin)
api.interceptors.request.use((config) => {
  const role = localStorage.getItem('activeRole');
  const token = role ? localStorage.getItem(`${role}_token`) : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const setAuth = (role, token, profile) => {
  localStorage.setItem('activeRole', role);
  localStorage.setItem(`${role}_token`, token);
  localStorage.setItem(`${role}_profile`, JSON.stringify(profile));
};

export const getProfile = (role) => {
  const raw = localStorage.getItem(`${role}_profile`);
  return raw ? JSON.parse(raw) : null;
};

export const logout = (role) => {
  localStorage.removeItem(`${role}_token`);
  localStorage.removeItem(`${role}_profile`);
  if (localStorage.getItem('activeRole') === role) {
    localStorage.removeItem('activeRole');
  }
};

export const isLoggedIn = (role) => !!localStorage.getItem(`${role}_token`);

// Wishlist management
export const addToWishlist = (bookId) => {
  const wishlist = JSON.parse(localStorage.getItem('user_wishlist') || '[]');
  if (!wishlist.includes(bookId)) {
    wishlist.push(bookId);
    localStorage.setItem('user_wishlist', JSON.stringify(wishlist));
  }
};

export const removeFromWishlist = (bookId) => {
  const wishlist = JSON.parse(localStorage.getItem('user_wishlist') || '[]');
  const filtered = wishlist.filter(id => id !== bookId);
  localStorage.setItem('user_wishlist', JSON.stringify(filtered));
};

export const getWishlist = () => {
  return JSON.parse(localStorage.getItem('user_wishlist') || '[]');
};

export const isInWishlist = (bookId) => {
  const wishlist = getWishlist();
  return wishlist.includes(bookId);
};

export default api;
