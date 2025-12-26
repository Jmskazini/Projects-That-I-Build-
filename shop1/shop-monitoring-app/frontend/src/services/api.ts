import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Auth API calls
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

// Stock API calls
export const fetchStock = async () => {
  const response = await api.get('/stock');
  return response.data;
};

export const addStock = async (stockData) => {
  const response = await api.post('/stock', stockData);
  return response.data;
};

export const editStock = async (id, stockData) => {
  const response = await api.put(`/stock/${id}`, stockData);
  return response.data;
};

// Sales API calls
export const fetchSales = async () => {
  const response = await api.get('/sales');
  return response.data;
};

export const recordSale = async (saleData) => {
  const response = await api.post('/sales', saleData);
  return response.data;
};

// Sections API calls
export const fetchSections = async () => {
  const response = await api.get('/sections');
  return response.data;
};

export const addSection = async (sectionData) => {
  const response = await api.post('/sections', sectionData);
  return response.data;
};

// User API calls
export const fetchUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const addUser = async (userData) => {
  const response = await api.post('/users', userData);
  return response.data;
};

export default api;