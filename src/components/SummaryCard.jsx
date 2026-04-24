import styles from './SummaryCard.module.css';

export default function SummaryCard({ total, count }) {
  return (
    <div className={styles.grid}>
      <div className={styles.card} style={{ background: 'linear-gradient(135deg,#f7971e,#ffd200)' }}>
        <p className={styles.label}>Total Spent</p>
        <h2 className={styles.value}>Rs. {total?.toLocaleString()}</h2>
      </div>
      <div className={styles.card} style={{ background: 'linear-gradient(135deg,#11998e,#38ef7d)' }}>
        <p className={styles.label}>Total Transactions</p>
        <h2 className={styles.value}>{count}</h2>
      </div>
    </div>
  );
}