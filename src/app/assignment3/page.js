
import styles from './layout3.module.css'

export default function Assignment3() {
  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles['box-1']}>Box one</div>
        <div className={styles['box-2']}>Box Two</div>
        <div className={styles['box-1']}>Box Three</div>
      </div>
      <div className={styles.box}>
        <div className={styles['box-5']}>Box one</div>
        <div className={styles['box-3']}>Box Two</div>
        <div className={styles['box-5']}>Box Three</div>
      </div>
      <div className={styles.box}>
        <div className={styles['box-6']}>Box one</div>
        <div className={styles['box-4']}>Box Two</div>
        <div className={styles['box-6']}>Box Three</div>
      </div>
    </div>
  );
}