import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerAPI } from '../api/auth.api';
import { useAuthStore } from '../store/authStore';
import styles from './Auth.module.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerAPI(form);
      setAuth(res.data.token, res.data.user);
      nav('/');
    } catch { setError('Registration failed'); }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.logo}>💸 SmartBudget</h1>
        <p className={styles.sub}>Create your account</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input className={styles.input} placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input className={styles.input} type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input className={styles.input} type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.btn} type="submit">Register</button>
        </form>
        <p className={styles.link}>Have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}