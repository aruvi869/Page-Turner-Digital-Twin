// src/components/Layout.jsx
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <div className={styles.backgroundWrapper}>
      <div className={styles.innerWrapper}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
