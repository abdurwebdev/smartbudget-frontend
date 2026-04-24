import { useState } from 'react';
import { useExpenseStore } from '../store/expenseStore';
import styles from './ExpenseForm.module.css';

const CATEGORIES = ['Food','Transport','Shopping','Health','Entertainment','Other'];

export default function ExpenseForm() {
  const { addExpense } = useExpenseStore();
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', note: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    setLoading(true);
    await addExpense({ ...form, amount: Number(form.amount) });
    setForm({ title: '', amount: '', category: 'Food', note: '' });
    setLoading(false);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Add Expense</h3>
      <input className={styles.input} placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
      <input className={styles.input} type="number" placeholder="Amount (Rs.)" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
      <select className={styles.input} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
      <input className={styles.input} placeholder="Note (optional)" value={form.note} onChange={e => setForm({...form, note: e.target.value})} />
      <button className={styles.btn} type="submit" disabled={loading}>{loading ? 'Adding...' : '+ Add Expense'}</button>
    </form>
  );
}