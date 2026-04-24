import { create } from 'zustand';
import { fetchExpenses, fetchSummary, createExpense, removeExpense } from '../api/expense.api';

export const useExpenseStore = create((set) => ({
  expenses: [],
  summary: [],
  totalSpent: 0,
  loading: false,

  loadExpenses: async () => {
    set({ loading: true });
    const [expRes, sumRes] = await Promise.all([fetchExpenses(), fetchSummary()]);
    set({ expenses: expRes.data, summary: sumRes.data.summary, totalSpent: sumRes.data.totalSpent, loading: false });
  },

  addExpense: async (data) => {
    const res = await createExpense(data);
    set(s => ({ expenses: [res.data, ...s.expenses] }));
  },

  deleteExpense: async (id) => {
    await removeExpense(id);
    set(s => ({ expenses: s.expenses.filter(e => e._id !== id) }));
  },
}));