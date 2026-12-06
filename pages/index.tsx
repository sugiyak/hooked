import Head from 'next/head';
import styles from '@/styles/Home.module.scss';
import Navbar from '@/components/navbar';
import HeaderTop from '@/components/headerTop';
import HeaderBottom from '@/components/headerBottom';
import Footer from '@/components/footer';
import StoryPreview from '@/components/storyPreview';
import { articles } from '@/content/articles';

export default function Home() {
  return (
    <>
      <Head>
        <title>Hooked Magazine</title>
        <meta name="description" content="Hooked Magazine: short stories about Japanese fishing, from squid lures to stepladders in the sea." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.headerContainer}>
        <Navbar />
        <HeaderTop />
        <HeaderBottom />
      </main>
      <section id="stories" aria-label="Stories">
        {articles.map((article) => <StoryPreview key={article.slug} article={article} />)}
      </section>
      <Footer />
    </>
  );
}
