import { useEffect } from 'react';
import { useExpenseStore } from '../store/expenseStore';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import CategoryChart from '../components/CategoryChart';
import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const { loadExpenses, expenses, summary, totalSpent, loading } = useExpenseStore();

  useEffect(() => { loadExpenses(); }, []);

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <h2 className={styles.heading}>Your Dashboard</h2>
        <SummaryCard total={totalSpent} count={expenses.length} />
        <div className={styles.grid}>
          <div>
            <ExpenseForm />
          </div>
          <div>
            {summary.length > 0 && <CategoryChart summary={summary} total={totalSpent} />}
          </div>
        </div>
        <div className={styles.section}>
          <h3 className={styles.subhead}>Recent Transactions</h3>
          {loading ? <p style={{color:'var(--text-muted)'}}>Loading...</p> : <ExpenseList />}
        </div>
      </main>
    </div>
  );
}