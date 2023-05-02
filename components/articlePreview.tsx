import styles from '@/styles/articlePreview.module.scss';
import oddStyles from '@/styles/articlePreviewOdd.module.scss'
import evenStyles from '@/styles/articlePreviewEven.module.scss';
import Image from 'next/image';
import Link from 'next/link';


interface ArticleProps {
  order_number: number;
  id: number;
  image: string;
  image_alt: string;
  title: string;
  subtitle: string;
  summary: string;
  articleLink: string;
  };


function ArticlePreview(props: ArticleProps): JSX.Element {
    

  //if article id is odd, '/images/wave-haikei-b1.svg', if it's even '/images/wave-haikei-b2.svg'
  const oddEvenStyles = props.order_number +1 %2 === 0 ? evenStyles : oddStyles;

  return (
    <div className={`${styles.flexContainer} ${oddEvenStyles.flexContainer}`} id={props.order_number.toString()}>
      			<article className={styles.card}>
				<div className={styles.articleImage}>
        <Image
            src={props.image}
            alt={props.image_alt}
            height="600"
            width="800"
          />
				</div>
				<div className={`${styles.articleBody} ${oddEvenStyles.articleBody}`}>
					<h2 className={styles.articleTitle}>{props.title}</h2>
					<h3 className={styles.articleSubtitle}>{props.subtitle}</h3>
					<p>
						{props.summary}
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