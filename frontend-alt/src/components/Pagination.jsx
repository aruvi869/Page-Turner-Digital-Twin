// src/components/Pagination.jsx
import { Link } from "react-router-dom";
import styles from './Pagination.module.css';

const Pagination = ({ page, pages }) => {
  if (pages <= 1) return null;

  return (
    <div className={styles.container}>
      {[...Array(pages).keys()].map((x) => (
        <Link
          key={x + 1}
          to={`/?page=${x + 1}`}
          className={`${styles.pageLink} ${
            x + 1 === page ? styles.active : ""
          }`}
        >
          {x + 1}
        </Link>
      ))}
    </div>
  );
};

export default Pagination;
