import { useState } from 'react';
import styles from '@/styles/Register.module.css';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page

    setSubmittedData({
      name,
      email,
      password,
    });

    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Form Pendaftaran</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="name">Nama Lengkap</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Anda"
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email">Alamat Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>
          Daftar Sekarang
        </button>
      </form>

      {submittedData && (
        <div className={styles.resultCard}>
          <h2 className={styles.resultTitle}>Pendaftaran Berhasil!</h2>
          <p className={styles.resultSubtitle}>Berikut adalah data yang Anda kirim:</p>
          
          <div className={styles.resultDetails}>
            <div className={styles.resultItem}>
              <strong>Nama:</strong> <span>{submittedData.name}</span>
            </div>
            <div className={styles.resultItem}>
              <strong>Email:</strong> <span>{submittedData.email}</span>
            </div>
            <div className={styles.resultItem}>
              <strong>Password:</strong> <code>{submittedData.password}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}