import Head from 'next/head';
import styles from '@/styles/Home.module.scss';
import Navbar from '@/components/navbar';
import HeaderTop from '@/components/headerTop';
import HeaderBottom from '@/components/headerBottom';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Hooked Magazine</title>
        <meta name="description" content="Hooked Magazine, a landing page for a magazine about Japanese fishing culture." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.headerContainer}>
        <Navbar />
        <HeaderTop />
        <HeaderBottom />
      </main>
      <Footer />
    </>
  );
}
