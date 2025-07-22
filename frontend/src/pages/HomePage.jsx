import { useEffect, useState } from "react";
import API from "../utils/axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SearchBar from "../components/SearchBar";
import MiniCart from "../components/MiniCart"; // ⬅️ Import MiniCart
import styles from "./HomePage.module.css";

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

const wittyMessages = [
  "Sorry, we ran out of books because admin went on a coffee break — permanently.",
  "We searched everywhere. But turns out, admin's idea of ‘many books’ is three.",
  "We searched high, low, and under the server ...nada.",
  "This isn’t Hogwarts.... spells don’t work in the search bar.",
  "Hmm… even Sherlock couldn’t find a match for that.",
  "Are you sure that wasn’t a dream? We can’t find it."
];

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [genreFilter, setGenreFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await API.get("/books");
        setBooks(res.data);

        const initialQty = {};
        res.data.forEach((book) => {
          initialQty[book._id] = 1;
        });
        setQuantities(initialQty);
      } catch (err) {
        console.error("Failed to fetch books", err);
      }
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

  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
  };

  const filteredBooks = books.filter((book) => {
    const matchesGenre = genreFilter ? book.category === genreFilter : true;
    const matchesSearch = searchQuery
      ? book.title.toLowerCase().includes(searchQuery) ||
        book.author.toLowerCase().includes(searchQuery)
      : true;
    return matchesGenre && matchesSearch;
  });

  const randomWittyMessage = wittyMessages[Math.floor(Math.random() * wittyMessages.length)];

  return (
    <div className={styles.backgroundWrapper}>
      {/* 🔍 Search Bar */}
      <div className={styles.searchBarWrapper}>
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* 🎯 Genre Filter */}
      <div className={styles.filterBar}>
        <label htmlFor="genreFilter" className={styles.filterLabel}>
          Sort by Genre:
        </label>
        <select
          id="genreFilter"
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className={styles.filterSelect}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* 📚 Book Grid */}
      <div className={styles.container}>
        {filteredBooks.length === 0 ? (
          <div className={styles.noBooksMessage}>
            <p>{randomWittyMessage}</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredBooks.map((book) => (
              <div key={book._id} className={styles.card}>
                {book.coverImage && (
                  <Link to={`/book/${book._id}`}>
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className={styles.image}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/250x350?text=No+Image";
                      }}
                      style={{ cursor: "pointer" }}
                    />
                  </Link>
                )}

                <h2 className={styles.title}>
                  <Link to={`/book/${book._id}`} className={styles.link}>
                    {book.title}
                  </Link>
                </h2>

                <p className={styles.author}>by {book.author}</p>
                <p className={styles.genre}>{book.category}</p>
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
        )}
      </div>

      {/* 🛒 MiniCart (Floating on right) */}
      <div className={styles.miniCartWrapper}>
        <MiniCart />
      </div>
    </div>
  );
};

export default HomePage;
