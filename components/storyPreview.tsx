import Link from 'next/link';
import type { Article } from '@/content/articles';
import styles from '@/styles/storyPreview.module.scss';

export default function StoryPreview({ article }: { article: Article }) {
  return (
    <article className={styles.band}>
      <div className={styles.card}>
        <img src={article.image.src} alt={article.imageAlt} width={800} height={500} loading="lazy" />
        <div className={styles.body}>
          <p className={styles.japanese} lang="ja">{article.japanese}</p>
          <h2>{article.title}</h2>
          <p>{article.summary}</p>
          <Link href={`/stories/${article.slug}`} className={styles.button} aria-label={`Read more: ${article.title}`}>
            Read more <span>&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
