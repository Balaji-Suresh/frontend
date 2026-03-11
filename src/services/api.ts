import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  register: (name: string, email: string, password: string) => 
    api.post('/auth/register', { name, email, password }),
};

export const stockAPI = {
  getPrice: (symbol: string) => api.get(`/stocks/price/${symbol}`),
  getRecommendation: (symbol: string) => api.get(`/stocks/recommendation/${symbol}`),
  getPortfolio: () => api.get('/stocks/portfolio'),
};

export const tradingAPI = {
  buyStock: (symbol: string, quantity: number) => 
    api.post('/trading/buy', { symbol, quantity }),
  sellStock: (symbol: string, quantity: number) => 
    api.post('/trading/sell', { symbol, quantity }),
  getTransactions: () => api.get('/trading/transactions'),
};

export default api;