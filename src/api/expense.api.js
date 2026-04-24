import api from './axiosInstance';
export const fetchExpenses = () => api.get('/expenses');
export const fetchSummary = () => api.get('/expenses/summary');
export const createExpense = (data) => api.post('/expenses', data);
export const removeExpense = (id) => api.delete(`/expenses/${id}`);