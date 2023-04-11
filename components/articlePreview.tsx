import styles from '@/styles/articlePreview.module.scss';
import oddStyles from '@/styles/articlePreviewOdd.module.scss'
import evenStyles from '@/styles/articlePreviewEven.module.scss';
import Image from 'next/image';
import Link from 'next/link';


interface ArticleProps {
  id: string;
  imageSrc: string;
  imageAlt: string;
  articleHeader: string;
  articleSummary: string;
  articleLink: string;
  };


function ArticlePreview(props: ArticleProps): JSX.Element {
    

  //if article id is odd, '/images/wave-haikei-b1.svg', if it's even '/images/wave-haikei-b2.svg'
  const oddEvenStyles = parseInt(props.id)%2 === 0 ? evenStyles : oddStyles;

  return (
    <div className={`${styles.flexContainer} ${oddEvenStyles.flexContainer}`} id={props.id}>
      			<article className={styles.card}>
				<div className={styles.articleImage}>
        <Image
            src={props.imageSrc}
            alt={props.imageAlt}
            height="600"
            width="800"
          />
				</div>
				<div className={`${styles.articleBody} ${oddEvenStyles.articleBody}`}>
					<h2 className={styles.articleTitle}>{props.articleHeader}</h2>
					<h3 className={styles.articleSubtitle}>Unleash your inner beast</h3>
					<p>
						{props.articleSummary}
					</p>
					<Link href={props.articleLink} className={styles.cardButton}>Read more <span>&rarr;</span></Link>
				</div>
			</article>
      <div className={styles.articleImage}>
          
      </div>
    </div>
  );
}

export default ArticlePreview;