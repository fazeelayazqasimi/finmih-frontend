import axios from 'axios';
import { io } from 'socket.io-client';

const MVP_URL = 'http://localhost:3001';

// REST API
export const mvpApi = axios.create({
  baseURL: MVP_URL,
  headers: { 'Content-Type': 'application/json' }
});

// WebSocket connection
export const socket = io(MVP_URL);

// WebSocket events
socket.on('connect', () => {
  console.log('✅ Connected to MVP server');
});

socket.on('price-update', (data) => {
  console.log('📊 Price update:', data);
});

socket.on('news-update', (data) => {
  console.log('📰 News update:', data);
});

// Portfolio APIs
export const getPortfolio = (userId) => 
  mvpApi.get(`/api/portfolio/${userId}`);

export const addAsset = (data) => 
  mvpApi.post('/api/portfolio/add', data);

// Alerts APIs
export const getAlerts = (userId) => 
  mvpApi.get(`/api/alerts/${userId}`);

export const createAlert = (data) => 
  mvpApi.post('/api/alerts', data);

// Prices APIs
export const getAllPrices = () => 
  mvpApi.get('/api/prices/all');

export const getTop50 = () => 
  mvpApi.get('/api/prices/top50');

export const getNews = () => 
  mvpApi.get('/api/prices/news');