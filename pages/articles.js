import styles from "@/styles/Articles.module.css";

export default function ArticlesPage({ articles }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Daftar Artikel (SSG)</h1>
      <div className={styles.grid}>
        {articles.map((article) => (
          <div key={article.id} className={styles.card}>
            <h2 className={styles.artTitle}>{article.title}</h2>
            <p className={styles.artBody}>{article.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const articles = await res.json();

  const limitArticles = articles.slice(0, 10);

  return {
    props: {
      articles: limitArticles,
    },
  };
}