// AdminBookListPage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const AdminBookListPage = () => {
  const [books, setBooks] = useState([]);
  const { userInfo } = useAuth();

  useEffect(() => {
    const fetchBooks = async () => {
      const { data } = await API.get("/books", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      setBooks(data);
    };
    fetchBooks();
  }, [userInfo]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      await API.delete(`/books/${id}`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      setBooks(books.filter((b) => b._id !== id));
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Manage Books</h2>
          <Link to="/admin/books/add" className="bg-green-600 text-white px-4 py-2 rounded">Add Book</Link>
        </div>
        <div className="grid gap-4">
          {books.map((book) => (
            <div key={book._id} className="border p-4 rounded flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{book.title}</h3>
                <p className="text-sm text-gray-600">Stock: {book.countInStock}</p>
              </div>
              <div className="space-x-2">
                <Link to={`/admin/books/edit/${book._id}`} className="text-blue-600">Edit</Link>
                <button onClick={() => handleDelete(book._id)} className="text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminBookListPage;
