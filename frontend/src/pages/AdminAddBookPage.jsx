import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import styles from "./AdminAddBookPage.module.css";

const genres = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery / Thriller",
  "Historical Fiction",
  "Self-Help / Personal Development",
  "Biography / Memoir",
  "Philosophy / Spirituality",
  "Technology / Programming",
];

const AdminAddBookPage = () => {
  const navigate = useNavigate();
  const { userInfo } = useAuth();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState(genres[0]);
  const [price, setPrice] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Custom validations
    const hasNumbers = /\d/.test(author);
    if (hasNumbers) {
      setError("Author name cannot contain numbers.");
      setLoading(false);
      return;
    }

    if (Number(price) <= 0) {
      setError("Price must be greater than zero.");
      setLoading(false);
      return;
    }

    if (Number(countInStock) < 0) {
      setError("Stock quantity cannot be negative.");
      setLoading(false);
      return;
    }

    try {
      await API.post(
        "/books",
        {
          title,
          author,
          description,
          category: genre,
          price: Number(price),
          countInStock: Number(countInStock),
          coverImage,
        },
        {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        }
      );
      alert("✅ Book added successfully!");
      navigate("/admin/books");
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to add book"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Add New Book</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="title" className={styles.label}>
              Title<span className={styles.required}>*</span>
            </label>
            <input
              id="title"
              type="text"
              className={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Enter book title"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="author" className={styles.label}>
              Author<span className={styles.required}>*</span>
            </label>
            <input
              id="author"
              type="text"
              className={styles.input}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              placeholder="Enter author name"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              Description<span className={styles.required}>*</span>
            </label>
            <textarea
              id="description"
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Brief description of the book"
              rows={4}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="genre" className={styles.label}>
              Genre<span className={styles.required}>*</span>
            </label>
            <select
              id="genre"
              className={styles.input}
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              required
            >
              {genres.map((g, idx) => (
                <option key={idx} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.inlineGroup}>
            <div className={styles.formGroup}>
              <label htmlFor="price" className={styles.label}>
                Price (₹)<span className={styles.required}>*</span>
              </label>
              <input
                id="price"
                type="number"
                min="0.01"
                step="0.01"
                className={styles.input}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                placeholder="e.g., 299.99"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="countInStock" className={styles.label}>
                Stock Quantity<span className={styles.required}>*</span>
              </label>
              <input
                id="countInStock"
                type="number"
                min="0"
                className={styles.input}
                value={countInStock}
                onChange={(e) => setCountInStock(e.target.value)}
                required
                placeholder="e.g., 10"
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="coverImage" className={styles.label}>
              Cover Image URL
            </label>
            <input
              id="coverImage"
              type="url"
              className={styles.input}
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "Adding..." : "Add Book"}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AdminAddBookPage;
