import styles from './CategoryChart.module.css';

export default function CategoryChart({ summary, total }) {
  const colors = ['#ffd200','#38ef7d','#667eea','#f7374f','#a18cd1','#fda085'];

  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Spending by Category</h3>
      {summary.map((s, i) => (
        <div key={s._id} className={styles.row}>
          <span className={styles.cat}>{s._id}</span>
          <div className={styles.barWrap}>
            <div className={styles.bar} style={{ width: `${(s.total/total)*100}%`, background: colors[i % colors.length] }} />
          </div>
          <span className={styles.amt}>Rs. {s.total.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}