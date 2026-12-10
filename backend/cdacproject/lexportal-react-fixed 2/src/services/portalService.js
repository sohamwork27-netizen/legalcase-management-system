import api from './api';

// These are suggested API contracts. Match them to your actual ASP.NET endpoints.
export const portalService = {
  getHearings: () => api.get('/hearings'),
  createHearingNote: (payload) => api.post('/hearings/notes', payload),
  getInvoices: () => api.get('/invoices'),
  getMessages: () => api.get('/messages'),
};
