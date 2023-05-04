// pages/index.tsx
import Head from 'next/head';
import styles from '@/styles/Home.module.scss';
import Navbar from '@/components/navbar';
import ArticlePreview from '@/components/articlePreview';
import HeaderTop from "@/components/headerTop";
import HeaderBottom from "@/components/headerBottom";
import Footer from '@/components/footer';
import { Article } from '../lib/database.types';
import { supabase } from '../lib/supabase';

type ArticlePageProps = {
  articles: Article[];
};

export default function Home({ articles }: ArticlePageProps) {
  return (
    <>
      <Head>
        <title>Hooked Magazine</title>
        <meta name="description" content="Read inspiring stories of Japanese fishing on Hooked Magazine. From ajing, eging to modern Japanese lures and traditional fishing." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.headerContainer}>
        <Navbar />
        <HeaderTop />
        <HeaderBottom />
      </main>
      {articles.map((article, index) => {
        return (
          <ArticlePreview
            key={index}
            order_number={index}
            id={article.id}
            image={article.image}
            image_alt={article.image_alt}
            title={article.title}
            subtitle={article.subtitle}
            summary={article.summary}
            articleLink={`/articles/${article.slug}`}
          />
        );
      })}
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  try {
    const { data, error } = await supabase
    .from('Articles')
    .select('*')

    if (error) {
      throw new Error(`Failed to fetch articles: ${error.message}`);
    }

    const articles: Article[] = data as Article[];

    return {
      props: {
        articles,
      },
    };
  } catch (error) {
    console.error('Error fetching articles:', error);
    return {
      props: {
        articles: [],
      },
    };
  }
}
