import { useExpenseStore } from '../store/expenseStore';
import styles from './ExpenseList.module.css';

const EMOJI = { Food:'🍔', Transport:'🚗', Shopping:'🛍', Health:'💊', Entertainment:'🎮', Other:'📦' };

export default function ExpenseList() {
  const { expenses, deleteExpense } = useExpenseStore();

  if (!expenses.length) return <p style={{color:'var(--text-muted)',textAlign:'center',padding:'2rem'}}>No expenses yet. Add one!</p>;

  return (
    <div className={styles.list}>
      {expenses.map(exp => (
        <div key={exp._id} className={styles.item}>
          <span className={styles.emoji}>{EMOJI[exp.category] || '📦'}</span>
          <div className={styles.info}>
            <p className={styles.name}>{exp.title}</p>
            <p className={styles.meta}>{exp.category} · {new Date(exp.date).toLocaleDateString()}</p>
          </div>
          <span className={styles.amount}>Rs. {exp.amount.toLocaleString()}</span>
          <button className={styles.del} onClick={() => deleteExpense(exp._id)}>✕</button>
        </div>
      ))}
    </div>
  );
}