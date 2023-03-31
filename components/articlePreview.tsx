import oddStyle from '@/styles/blogPreviewOdd.module.scss';
import evenStyle from '@/styles/blogPreviewEven.module.scss';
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
    
  var styles = (parseInt(props.id)%2 ===0) ? evenStyle : oddStyle;
  return (
    <main className={styles.gridContainer} id={props.id}>

      <div className={styles.blogGridBox}>
        <div className={styles.blogHeader}>{props.articleHeader}</div>
        <div className={styles.blogText}>{props.articleSummary}</div>
        <Link href={props.articleLink} className={styles.blogLink}><div>Read more</div></Link>
      </div>

      <div className={styles.imageGridBox}>
        <div className={styles.imageContainer}>
          <Image
          src={props.imageSrc}
          alt={props.imageAlt}
          height={400}
          width={600}
          />
        </div>
      </div>

      <div className={styles.nextButtonBox}>
        <div className={styles.nextButton}>
        <Link href="#2" scroll={false}>
          <div>
            <Image
              src="/images/chevron-double-down-green.svg"
              alt='⬇︎'
              height={40}
              width={40}
            />
          </div>
        </Link>
        </div>
      </div>
    </main>
  );
}

export default ArticlePreview;