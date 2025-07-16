// BookDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/axios";
import { useCart } from "../context/CartContext";
import Layout from "../components/Layout";

const BookDetailPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get(`/books/${id}`).then((res) => setBook(res.data));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(book, qty);
  };

  if (!book) return <Layout>Loading...</Layout>;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto p-6 border rounded shadow">
        <h2 className="text-2xl font-bold">{book.title}</h2>
        <p className="text-gray-600">{book.author}</p>
        <p className="my-2">{book.description}</p>
        <p className="text-blue-600 font-bold">₹{book.price}</p>
        <div className="my-4 flex items-center gap-2">
          <label>Quantity:</label>
          <input
            type="number"
            value={qty}
            min="1"
            max={book.countInStock}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-20 border p-1"
          />
        </div>
        <button onClick={handleAddToCart} className="bg-green-600 text-white px-4 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </Layout>
  );
};

export default BookDetailPage;
