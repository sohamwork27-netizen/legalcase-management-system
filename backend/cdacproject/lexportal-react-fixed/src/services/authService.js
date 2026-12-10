import api from './api.js';

// These are starter endpoint assumptions. Update them to match your ASP.NET API routes and DTOs.
export const signIn = (credentials) => api.post('/auth/login', credentials);
export const signUp = (details) => api.post('/auth/register', details);

export function getAuthErrorMessage(error, fallback) {
  return error?.response?.data?.message
    || error?.response?.data?.title
    || error?.response?.data?.errors?.[Object.keys(error?.response?.data?.errors || {})[0]]?.[0]
    || (error?.code === 'ERR_NETWORK'
      ? 'Could not reach the server. Check that your ASP.NET backend is running and the API URL in .env is correct.'
      : fallback);
}
