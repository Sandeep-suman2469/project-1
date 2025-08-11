import Link from "next/link";
import styles from './layout2.module.css'

export default function Assignment2() {
  return (
    <div className={styles.container}>
      <div className={styles.nav}>Nav</div>

      <div className={styles.content}>
            <div className={styles.header}>Header</div>
            <div className={styles.middle}>
                <div className={styles.article}>Article</div>
                <div className={styles.aside}>Aside</div>
            </div>
            <div className={styles.footer}>Footer</div>
      </div>
    </div>
  );
}