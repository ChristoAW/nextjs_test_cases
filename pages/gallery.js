import Image from 'next/image';
import styles from '@/styles/Gallery.module.css';

export default function GalleryPage() {
  const images = [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1765873360301-a1ffdfa75818?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Galeri Gambar Teroptimasi</h1>
      <p className={styles.subtitle}>Menampilkan gambar menggunakan komponen next/image</p>

      <div className={styles.grid}>
        {images.map((url, index) => (
          <div key={index} className={styles.imageWrapper}>
            <Image
              src={url}
              alt={`Galeri Pemandangan ${index + 1}`}
              width={400}
              height={300}
              className={styles.optimizedImage}
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAoMBgDTD2qgAAAAASUVORK5CYII=" //Placeholder 1x1 grey pixel
            />
          </div>
        ))}
      </div>
    </div>
  );
}