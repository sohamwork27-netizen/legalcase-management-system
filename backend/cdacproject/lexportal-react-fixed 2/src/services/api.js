import axios from 'axios';

// Set VITE_API_BASE_URL in .env to the base URL of your ASP.NET Core Web API.
// Example: https://localhost:7001/api
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

export default api;
