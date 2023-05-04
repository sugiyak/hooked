import styles from '@/styles/articleDetail.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { Article } from '../lib/database.types';
import Navbar from './navbar';
import { url } from 'inspector';
import Footer from './footer';

type ArticlePageProps = {
    article: Article;
  };
  


function ArticleDetail(props: ArticlePageProps): JSX.Element {
    
    return (
        <>
            <main className={styles.headerContainer}>
                <Navbar/>
                <div className={styles.headerImage} style={{backgroundImage: "url(" + props.article.image + ")"}}>
                    <h1 className={styles.headerTitle}>{props.article.title}</h1>
                </div>
            </main>
            <div className={styles.articleText}>
                <h1>{props.article.subtitle}</h1>
                <p>{props.article.content}</p>
            </div>
            <Footer/>
        </>
    );
  }
  
  export default ArticleDetail;