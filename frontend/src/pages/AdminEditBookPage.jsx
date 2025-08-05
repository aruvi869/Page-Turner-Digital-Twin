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
    if (!userInfo?.token) {
      navigate("/login");
      return;
    }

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
      } catch (error) {
        setError(error.response?.data?.message || "Failed to fetch book.");
        console.error("❌ Failed to fetch book:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id, userInfo, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Author should not contain numbers
    const authorHasDigits = /\d/.test(author);
    if (authorHasDigits) {
      setError("Author name cannot contain numbers.");
      return;
    }

    // Price must be greater than 0
    if (price <= 0) {
      setError("Price must be greater than 0.");
      return;
    }

    if (!userInfo?.token) {
      setError("Not authorized. Please login again.");
      return;
    }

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

      navigate("/admin/books");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update book.");
      console.error("❌ Failed to update book:", err);
    } finally {
      setLoading(false);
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
              <label className={styles.label}>Genre</label>
              <select
                className={styles.input}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Genre</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science Fiction">Science Fiction</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Mystery / Thriller">Mystery / Thriller</option>
                <option value="Historical Fiction">Historical Fiction</option>
                <option value="Self-Help / Personal Development">Self-Help / Personal Development</option>
                <option value="Biography / Memoir">Biography / Memoir</option>
                <option value="Philosophy / Spirituality">Philosophy / Spirituality</option>
                <option value="Technology / Programming">Technology / Programming</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Price</label>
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
              <label className={styles.label}>Stock Quantity</label>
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
              {coverImage && (
                <div className={styles.imagePreview}>
                  <img
                    src={coverImage}
                    alt="Cover Preview"
                    style={{
                      width: "150px",
                      marginTop: "10px",
                      borderRadius: "4px",
                      boxShadow: "0 0 6px rgba(0,0,0,0.1)",
                    }}
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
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
