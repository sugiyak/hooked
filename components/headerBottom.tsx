import styles from '@/styles/headerBottom.module.scss';
import Image from 'next/image';
import Link from 'next/link';


function HeaderBottom(): JSX.Element {
  return (
    <div className={styles.bottomFlexWrapper}>
      <div className={styles.subText}>Your fishing inspirations</div>

      <div className={styles.doodle}>
      </div>
    </div>
  );
}

export default HeaderBottom;