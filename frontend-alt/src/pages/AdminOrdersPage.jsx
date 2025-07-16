import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../utils/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

const AdminOrdersPage = () => {
  const { userInfo } = useAuth();
  const [orders, setOrders] = useState([]);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });
      setOrders(data);

      // ✅ Optional: notify about out-of-stock books
      const booksRes = await API.get("/books", {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      const outOfStockBooks = booksRes.data.filter(
        (book) => book.countInStock === 0
      );

      if (outOfStockBooks.length > 0) {
        toast.error(
          `${outOfStockBooks.length} book(s) out of stock. Please restock.`
        );
      }
    } catch (err) {
      console.error("Error fetching orders/books:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [userInfo]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    try {
      await API.patch(
        `/orders/${orderId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );
      await fetchOrders(); // Refresh after update
      toast.success("Order status updated");
    } catch (err) {
      console.error("Error updating order:", err);
      toast.error("Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const statusOptions = ["Processing", "Shipped", "Delivered", "Cancelled"];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">📦 Admin: All Orders</h2>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <table className="w-full border text-sm text-left">
            <thead>
              <tr className="bg-gray-100 text-xs">
                <th className="p-2">ID</th>
                <th className="p-2">User</th>
                <th className="p-2">Total</th>
                <th className="p-2">Status</th>
                <th className="p-2">Date</th>
                <th className="p-2">PDF</th> {/* ✅ New column */}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-2">{order._id}</td>
                  <td className="p-2">{order.user?.name}</td>
                  <td className="p-2">₹{order.totalPrice}</td>
                  <td className="p-2">
                    <select
                      value={order.status || "Processing"}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      disabled={updatingOrderId === order._id}
                      className="border px-2 py-1 rounded"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2">
                    {new Date(order.createdAt).toLocaleString()}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() =>
                        window.open(`/api/orders/${order._id}/pdf`, "_blank")
                      }
                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default AdminOrdersPage;
