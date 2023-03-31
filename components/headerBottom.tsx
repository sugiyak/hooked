import styles from '@/styles/headerBottom.module.scss';
import Image from 'next/image';
import Link from 'next/link';


function HeaderBottom(): JSX.Element {
  return (
    <div className={styles.bottomFlexWrapper}>

      <div className={styles.doodle}>
      </div>

      <div className={styles.nextButtonBox}>
        <div className={styles.nextButton}>
          <Link href="#1" scroll={false}>
            <div>
              <Image
                src="/images/chevron-double-down.svg"
                alt='⬇︎'
                height={30}
                width={30}
              />
            </div>
          </Link>
        </div>
    </div>

  </div>
  );
}

export default HeaderBottom;