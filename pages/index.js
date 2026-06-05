import Link from 'next/link';
import styles from '@/styles/Home.module.css';

export default function HomePage({ users }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Daftar Pengguna</h1>
      <p className={styles.subtitle}>Pilih pengguna untuk melihat detail informasi (SSR)</p>
      
      <div className={styles.grid}>
        {users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id} className={styles.card}>
            <div className={styles.avatar}>
              {user.name.charAt(0)}
            </div>
            <div className={styles.info}>
              <h2 className={styles.userName}>{user.name}</h2>
              <p className={styles.userEmail}>{user.email}</p>
            </div>
            <span className={styles.arrow}>&rarr;</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await res.json();

    return {
      props: {
        users,
      },
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { props: { users: [] } };
  }
}