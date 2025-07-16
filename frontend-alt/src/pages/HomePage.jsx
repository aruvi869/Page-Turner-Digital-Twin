import { useEffect, useState } from "react";
import API from "../utils/axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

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
      res.data.forEach(book => {
        initialQty[book._id] = 1;
      });
      setQuantities(initialQty);
    };
    fetchBooks();
  }, []);

  const handleQtyChange = (bookId, value) => {
    setQuantities(prev => ({
      ...prev,
      [bookId]: Number(value),
    }));
  };

  const handleAddToCart = (book) => {
    const qty = quantities[book._id] || 1;
    addToCart(book, qty);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📚 Book Catalog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book._id}
            className="border border-purple-400 rounded shadow-sm p-4 hover:shadow-lg transition-all"
          >
            <h2 className="text-xl font-semibold text-purple-800">
              <Link to={`/books/${book._id}`} className="hover:underline">
                {book.title}
              </Link>
            </h2>
            <p className="text-gray-600">by {book.author}</p>
            <p className="text-green-700 font-bold mt-2">₹{book.price}</p>
            <p className="text-sm mt-2 line-clamp-3 text-gray-700">{book.description}</p>

            {book.countInStock > 0 ? (
              <>
                <div className="mt-4 flex items-center space-x-2">
                  <label htmlFor={`qty-${book._id}`}>Qty:</label>
                  <select
                    id={`qty-${book._id}`}
                    value={quantities[book._id] || 1}
                    onChange={(e) => handleQtyChange(book._id, e.target.value)}
                    className="border px-2 py-1 rounded"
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
                  className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                  Add to Cart
                </button>
              </>
            ) : (
              <p className="text-red-500 mt-4 font-medium">Out of Stock</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
