import Head from 'next/head';
import styles from '@/styles/about.module.scss';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function About() {
    
    return (
        <>
            <Head>
                <title>About | Hooked Magazine</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <div className={styles.aboutContainer}>
            <Navbar/>                
                <div className={styles.aboutText}>
                    <h1>Our Journey</h1>
                    <p>Hooked began as a simple idea: to share the beauty and intricacies of Japanese fishing culture with the world. Today, it has grown into a vibrant community of anglers, enthusiasts, and those curious about the ancient and modern practices that make fishing in Japan unique.</p>
                    <h1>Why Japanese Fishing Culture?</h1>
                    <p>Japan, an island nation with a rich maritime history, has developed a myriad of fishing techniques and traditions. From the Tenyomizu fishing of the mountain streams, the Kaburazuri techniques used in coastal areas, to the modern urban fishing cultures of Tokyo, every corner of Japan has a story to tell about its relationship with the waters.

At Hooked, we dive deep into these waters, bringing you stories, techniques, and insights that go beyond just catching fish. We delve into the cultural, historical, and environmental aspects of fishing in Japan.</p>
                </div>
                <Footer/>
            </div>

            
        </>
    );
  }
