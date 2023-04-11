import styles from '@/styles/headerTop.module.scss';

function HeaderTop(): JSX.Element {
  return (

    <div className={styles.headerFlexbox}>
        <header className={styles.headerTitle}>HOOKED MAGAZINE</header>

    </div>
  );
}

export default HeaderTop;