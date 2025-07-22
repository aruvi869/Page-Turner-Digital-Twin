import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import styles from "./AdminBookListPage.module.css";

const AdminBookListPage = () => {
  const [books, setBooks] = useState([]);
  const { userInfo } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await API.get("/books", {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setBooks(data);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to load books"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [userInfo]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await API.delete(`/books/${id}`, {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setBooks((prev) => prev.filter((b) => b._id !== id));
        alert("✅ Book deleted successfully.");
      } catch (err) {
        alert(
          err.response?.data?.message || err.message || "Failed to delete book"
        );
      }
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>Manage Books</h2>
          <Link to="/admin/books/add" className={styles.addButton}>
            + Add Book
          </Link>
        </header>

        {loading ? (
          <p className={styles.statusMsg}>Loading books...</p>
        ) : error ? (
          <p className={`${styles.statusMsg} ${styles.errorMsg}`}>{error}</p>
        ) : books.length === 0 ? (
          <p className={styles.statusMsg}>No books found.</p>
        ) : (
          <div className={styles.bookList}>
            {books.map((book) => (
              <div key={book._id} className={styles.bookCard}>
                <div>
                  <h3 className={styles.bookTitle}>{book.title}</h3>
                  <p className={styles.stock}>Stock: {book.countInStock}</p>
                </div>

                <div className={styles.actions}>
                  <Link
                    to={`/admin/books/edit/${book._id}`}
                    className={styles.editBtn}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className={styles.deleteBtn}
                    aria-label={`Delete ${book.title}`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminBookListPage;
