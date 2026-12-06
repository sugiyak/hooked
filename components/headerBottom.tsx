import styles from '@/styles/headerBottom.module.scss';


function HeaderBottom() {
  return (
    <div className={styles.bottomFlexWrapper}>
      <div className={styles.subText}>Your fishing inspirations</div>

      <div className={styles.doodle}>
      </div>
    </div>
  );
}

export default HeaderBottom;