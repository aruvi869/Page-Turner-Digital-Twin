// src/components/Layout.jsx
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  return (
    <main className={styles.layout}>
      {children}
    </main>
  );
};

export default Layout;
