import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { articles } from '@/content/articles';
import styles from '@/styles/story.module.scss';

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: articles.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});

export default function Story({ slug }: Props) {
  const index = articles.findIndex((a) => a.slug === slug);
  const article = articles[index];
  const next = articles[(index + 1) % articles.length];

  return (
    <>
      <Head>
        <title>{`${article.title} | Hooked Magazine`}</title>
        <meta name="description" content={article.summary} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <main className={styles.story}>
        <header className={styles.header}>
          <p className={styles.japanese} lang="ja">{article.japanese}</p>
          <h1>{article.title}</h1>
          <p className={styles.subtitle}>{article.subtitle}</p>
        </header>
        <img className={styles.image} src={article.image.src} alt={article.imageAlt} width={800} height={500} />
        <dl className={styles.facts}>
          {article.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <article className={styles.text}>
          {article.sections.map((section, i) => (
            <section key={i}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <section className={styles.sources}>
            <h2>Sources</h2>
            <ul>
              {article.sources.map(({ name, url }) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>
              ))}
            </ul>
          </section>
        </article>
        <Link className={styles.next} href={`/stories/${next.slug}`}>
          <span>Next story</span>
          {next.title} &rarr;
        </Link>
      </main>
      <Footer />
    </>
  );
}
