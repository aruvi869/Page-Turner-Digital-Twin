import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/axios";
import { useCart } from "../context/CartContext";
import Layout from "../components/Layout";
import styles from "./BookDetailPage.module.css";

const BookDetailPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    API.get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => {
        console.error("Failed to fetch book:", err);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(book, qty);
  };

  if (!book) return <Layout>Loading...</Layout>;

  return (
    <Layout>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          {book.coverImage && !imageError ? (
            <img
              src={book.coverImage}
              alt={`${book.title} cover`}
              className={styles.coverImage}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={styles.fallback}>
              <span>No Image Available</span>
            </div>
          )}
        </div>

        <div className={styles.details}>
          <h2 className={styles.title}>{book.title}</h2>
          <p className={styles.author}>by {book.author}</p>
          <p className={styles.description}>{book.description}</p>
          <p className={styles.price}>₹{book.price.toFixed(2)}</p>

          <div className={styles.quantityWrapper}>
            <label htmlFor="quantity" className={styles.label}>
              Quantity:
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              max={book.countInStock}
              value={qty}
              onChange={(e) => {
                let val = Number(e.target.value);
                if (val < 1) val = 1;
                else if (val > book.countInStock) val = book.countInStock;
                setQty(val);
              }}
              className={styles.quantityInput}
            />
            <span className={styles.stockInfo}>
              {book.countInStock} in stock
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className={styles.addToCartBtn}
            disabled={book.countInStock === 0}
            aria-disabled={book.countInStock === 0}
          >
            {book.countInStock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default BookDetailPage;
