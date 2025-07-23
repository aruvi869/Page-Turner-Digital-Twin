// src/components/Layout.jsx
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    navigate(-1); // go to previous page
  };

  const isHome = location.pathname === '/'; // hide back button on homepage (optional)

  return (
    <div className={styles.backgroundWrapper}>
      <div className={styles.innerWrapper}>
        {!isHome && (
          <button onClick={handleBack} className={styles.backButton}>
            ← Back
          </button>
        )}
        {children}
      </div>
    </div>
  );
};

export default Layout;
