import Head from 'next/head';
import styles from '@/styles/Home.module.scss';
import Navbar from '@/components/navbar';
import ArticlePreview from '@/components/articlePreview';
import HeaderTop from "@/components/headerTop"
import HeaderBottom from "@/components/headerBottom"
import Footer from '@/components/footer';
import { Article } from '../lib/database.types';

type ArticlePageProps = {
  articles: Article[];
};

export default function Home({ articles }: ArticlePageProps) {

  console.log(articles)

  return (
    <>
      <Head>
        <title>Hooked Magazine</title>
        <meta name="description" content="Read inspiring stories of Japanese fishing on Hooked Magazine. From ajing, eging to modern Japanese lures and traditional fishing." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.haederContainer}>
        <Navbar/>
        <HeaderTop/>  
        <HeaderBottom/>
      </main>
      {articles.map((article, index)=>{
        return(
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
        />)
      })}
      <Footer />
    </>
  )
}

// This function gets called at build time on server-side.
// It won't be called on client-side, so you can even do
// direct database queries.
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/allArticles`);
    console.log('API response:', res);

    if (!res.ok) {
      throw new Error(`Failed to fetch articles. Status: ${res.status}`);
    }

    const articles = await res.json();
    console.log('Parsed articles:', articles);

    // By returning { props: { posts } }, the Blog component
    // will receive `posts` as a prop at build time
    return {
      props: {
        articles,
      },
    }
  } catch (error) {
    console.error('Error fetching articles:', error);
    return {
      props: {
        articles: [],
      },
    };
  }
}