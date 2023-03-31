import styles from '@/styles/siteTitle.module.scss';


function SiteTitle(): JSX.Element {
  return (
    <div className={styles.headerFlexbox}>
        <header className={styles.headerTitle}>HOOKED MAGAZINE</header>
    </div>
  );
}

export default SiteTitle;