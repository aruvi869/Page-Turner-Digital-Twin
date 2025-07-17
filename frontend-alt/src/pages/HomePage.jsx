import { useEffect, useState } from "react";
import API from "../utils/axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./HomePage.module.css";

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [quantities, setQuantities] = useState({});
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await API.get("/books");
      setBooks(res.data);

      // Initialize quantities for each book with 1
      const initialQty = {};
      res.data.forEach((book) => {
        initialQty[book._id] = 1;
      });
      setQuantities(initialQty);
    };
    fetchBooks();
  }, []);

  const handleQtyChange = (bookId, value) => {
    setQuantities((prev) => ({
      ...prev,
      [bookId]: Number(value),
    }));
  };

  const handleAddToCart = (book) => {
    const qty = quantities[book._id] || 1;
    addToCart(book, qty);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>📚 Book Catalog</h1>
      <div className={styles.grid}>
        {books.map((book) => (
          <div key={book._id} className={styles.card}>
            <h2 className={styles.title}>
              <Link to={`/books/${book._id}`} className={styles.link}>
                {book.title}
              </Link>
            </h2>
            <p className={styles.author}>by {book.author}</p>
            <p className={styles.price}>₹{book.price}</p>
            <p className={styles.description}>{book.description}</p>

            {book.countInStock > 0 ? (
              <>
                <div className={styles.qtyContainer}>
                  <label htmlFor={`qty-${book._id}`} className={styles.qtyLabel}>
                    Qty:
                  </label>
                  <select
                    id={`qty-${book._id}`}
                    value={quantities[book._id] || 1}
                    onChange={(e) => handleQtyChange(book._id, e.target.value)}
                    className={styles.qtySelect}
                  >
                    {[...Array(book.countInStock).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => handleAddToCart(book)}
                  className={styles.addButton}
                >
                  Add to Cart
                </button>
              </>
            ) : (
              <p className={styles.outOfStock}>Out of Stock</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
