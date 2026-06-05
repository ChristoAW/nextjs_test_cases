import Link from 'next/link';
import styles from '@/styles/UserDetail.module.css';

export default function UserDetailPage({ user, error }) {
  // If something went wrong fetching the user data
  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <h2>Mohon maaf Terjadi Kesalahan</h2>
          <p>{error}</p>
          <Link href="/" className={styles.backButton}>&larr; Kembali ke Beranda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>
        &larr; Kembali ke Daftar Pengguna
      </Link>

      <div className={styles.profileCard}>
        <div className={styles.header}>
          <div className={styles.bigAvatar}>{user.name.charAt(0)}</div>
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.username}>@{user.username}</p>
        </div>

        <hr className={styles.divider} />

        <div className={styles.details}>
          <div className={styles.detailItem}>
            <strong>Email:</strong> <span>{user.email}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>No. Telp:</strong> <span>{user.phone}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>Website:</strong> <a href={`https://${user.website}`} target="_blank" rel="noreferrer" className={styles.link}>{user.website}</a>
          </div>
          <div className={styles.detailItem}>
            <strong>Perusahaan:</strong> <span>{user.company?.name}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>Alamat:</strong> <span>{user.address?.street}, {user.address?.suite}, {user.address?.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.query;

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    
    if (!res.ok) {
      return {
        props: { error: `Pengguna dengan ID ${id} tidak ditemukan.` }
      };
    }

    const user = await res.json();

    return {
      props: {
        user,
      },
    };
  } catch (err) {
    return {
      props: { error: 'Gagal mengambil data dari server.' }
    };
  }
}