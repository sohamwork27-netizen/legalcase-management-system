import api from './api';

// Change these routes if your ASP.NET controllers use different route names.
export const caseService = {
  getAll: () => api.get('/cases'),
  getById: (id) => api.get(`/cases/${id}`),
  create: (payload) => api.post('/cases', payload),
  update: (id, payload) => api.put(`/cases/${id}`, payload),
  remove: (id) => api.delete(`/cases/${id}`),
};
