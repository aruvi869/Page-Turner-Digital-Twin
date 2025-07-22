import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from './Header.module.css';

const Header = () => {
  const { userInfo, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>📖 PageTurner</Link>

        <nav className={styles.nav}>
          <Link to="/cart" className={styles.link}>🛒 Cart</Link>

          {userInfo ? (
            <>
              <Link to="/myorders" className={styles.link}>📦 My Orders</Link>
              <Link to="/profile" className={styles.link}>👤 Profile</Link>

              {userInfo.isAdmin && (
                <>
                  <Link to="/admin/books" className={styles.link}>📚 Admin Books</Link>
                  <Link to="/admin/orders" className={styles.link}>🧾 Admin Orders</Link>
                  <Link to="/admin/feedback" className={styles.link}>🗒 Feedback</Link>
                </>
              )}

              <button onClick={logout} className={styles.logoutButton}>
                🔓 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.link}>🔐 Login</Link>
              <Link to="/register" className={styles.link}>📝 Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
