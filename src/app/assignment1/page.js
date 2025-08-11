import styles from './layout1.module.css'
export default function Assignment1() {
  return (
    <div className={styles['flex-container']}>
       <div className={styles.header}><span style={{ padding:'20px'}}>Header</span></div>
       <div className={styles.middle}>
         <div className={styles.article}><span style={{ padding:'20px' }}>article</span></div>
         <div className={styles.aside}><span style={{ padding:'20px' }}>Aside</span></div>
         <div className={styles.nav}><span style={{ padding:'20px' }}>Nav</span></div>
       </div>
      <div className={styles.footer}><span style={{ padding:'20px' }}>footer</span></div>
    </div>
  );
}