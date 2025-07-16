import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const AdminAddBookPage = () => {
  const navigate = useNavigate();
  const { userInfo } = useAuth();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(0);
  const [countInStock, setCountInStock] = useState(0);
  const [coverImage, setCoverImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post(
        "/books",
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
      console.error("❌ Failed to add book:", err);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Add New Book</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block font-semibold mb-1">Title</label>
            <input className="w-full border p-2" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Author</label>
            <input className="w-full border p-2" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Description</label>
            <textarea className="w-full border p-2" value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Category</label>
            <input className="w-full border p-2" type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Price – <span className="italic text-sm">edit column</span></label>
            <input className="w-full border p-2" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Stock Quantity – <span className="italic text-sm">edit column</span></label>
            <input className="w-full border p-2" type="number" value={countInStock} onChange={(e) => setCountInStock(Number(e.target.value))} required />
          </div>

          <div>
            <label className="block font-semibold mb-1">Cover Image URL</label>
            <input className="w-full border p-2" type="text" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} />
          </div>

          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
            Add Book
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AdminAddBookPage;
