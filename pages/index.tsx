import Head from 'next/head';
import styles from '@/styles/Home.module.scss';
import Navbar from '@/components/navbar';
import ArticlePreview from '@/components/articlePreview';
import SiteTitle from "@/components/siteTitle"
import HeaderBottom from "@/components/headerBottom"
import Footer from '@/components/footer';


export default function Home() {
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
        <SiteTitle/>  
        <HeaderBottom/>
      </main>ts
      <ArticlePreview
      id="1"
      imageSrc="/images/ajing-circle.png"
      imageAlt="photo of Aji(Horse Mackerel) fish"
      articleHeader="Going Ultra Light"
      articleSummary='Catch subtlest vibrations of Aji(horse mackerel) with specialized gears and your finesse. Ajing has been gaining popularity in Japan and other parts of Asia in recent years....'
      articleLink=""
      />
     <ArticlePreview
      id="2"
      imageSrc="/images/yellowTail.webp"
      imageAlt="photo of Yellowtail fish"
      articleHeader="Microbait for Monsters"
      articleSummary='Spring is time of booming, even under the sea. On the coast of Wakayama, young fish hatch and roam the coastline...'
      articleLink=""
      />
      <Footer />
    </>
  )
}
