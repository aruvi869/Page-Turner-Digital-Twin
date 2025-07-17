import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import styles from "./AdminEditBookPage.module.css";

const AdminEditBookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useAuth();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(0);
  const [countInStock, setCountInStock] = useState(0);
  const [coverImage, setCoverImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(`/books/${id}`, {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setTitle(data.title);
        setAuthor(data.author);
        setDescription(data.description);
        setCategory(data.category);
        setPrice(data.price);
        setCountInStock(data.countInStock);
        setCoverImage(data.coverImage);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError("Failed to fetch book details.");
        console.error("❌ Failed to fetch book:", error);
      }
    };

    fetchBook();
  }, [id, userInfo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await API.put(
        `/books/${id}`,
        {
          title,
          author,
          description,
          category,
          price,
          countInStock,
          coverImage,
        },
        {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        }
      );
      setLoading(false);
      navigate("/admin/books");
    } catch (err) {
      setLoading(false);
      setError("Failed to update book. Please try again.");
      console.error("❌ Failed to update book:", err);
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.heading}>Edit Book</h2>

        {loading && <p className={styles.info}>Loading...</p>}
        {error && <p className={styles.error}>{error}</p>}

        {!loading && (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Title</label>
              <input
                className={styles.input}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Author</label>
              <input
                className={styles.input}
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Description</label>
              <textarea
                className={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Category</label>
              <input
                className={styles.input}
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Price –{" "}
                <span className={styles.subLabel}>edit column</span>
              </label>
              <input
                className={styles.input}
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
                min={0}
                step="0.01"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Stock Quantity –{" "}
                <span className={styles.subLabel}>edit column</span>
              </label>
              <input
                className={styles.input}
                type="number"
                value={countInStock}
                onChange={(e) => setCountInStock(Number(e.target.value))}
                required
                min={0}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Cover Image URL</label>
              <input
                className={styles.input}
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <button type="submit" className={styles.button} disabled={loading}>
              {loading ? "Updating..." : "Update Book"}
            </button>
          </form>
        )}
      </div>
    </Layout>
  );
};

export default AdminEditBookPage;
