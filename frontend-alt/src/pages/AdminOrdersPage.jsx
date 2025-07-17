import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../utils/axios";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import styles from "./AdminOrdersPage.module.css";

const statusOptions = ["Processing", "Shipped", "Delivered", "Cancelled"];

const AdminOrdersPage = () => {
  const { userInfo } = useAuth();
  const [orders, setOrders] = useState([]);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get("/orders", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      setOrders(data);

      // Optional: notify about out-of-stock books
      const booksRes = await API.get("/books", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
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
      toast.error("Failed to fetch orders");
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
          headers: { Authorization: `Bearer ${userInfo.token}` },
        }
      );
      await fetchOrders();
      toast.success("Order status updated");
    } catch (err) {
      console.error("Error updating order:", err);
      toast.error("Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.heading}>📦 Admin: All Orders</h2>

        {orders.length === 0 ? (
          <p className={styles.noOrders}>No orders found.</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>PDF</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className={styles.idCell}>{order._id}</td>
                    <td>{order.user?.name || "N/A"}</td>
                    <td>₹{order.totalPrice.toFixed(2)}</td>
                    <td>
                      <select
                        className={styles.select}
                        value={order.status || "Processing"}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        disabled={updatingOrderId === order._id}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td>
                      <button
                        onClick={() =>
                          window.open(`/api/orders/${order._id}/pdf`, "_blank")
                        }
                        className={styles.downloadBtn}
                        aria-label={`Download PDF for order ${order._id}`}
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminOrdersPage;
