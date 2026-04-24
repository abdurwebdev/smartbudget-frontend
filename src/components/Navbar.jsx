import { useAuthStore } from '../store/authStore';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>💸 SmartBudget</span>
      <div className={styles.right}>
        <span className={styles.user}>Hey, {user?.name}</span>
        <button className={styles.btn} onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}