import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../utils/axios";
import Layout from "../components/Layout";
import styles from "./MyOrdersPage.module.css";
import { useParams } from "react-router-dom"; 

const MyOrdersPage = () => {
  const { userInfo } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
const { id: userId } = useParams();
  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const { data } = await API.get("/orders/myorders", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });
        setOrders(data);
      } catch (error) {
        console.error("Error fetching your orders:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userInfo) fetchMyOrders();
  }, [userInfo]);

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.heading}>My Orders</h2>

        {loading ? (
          <p className={styles.message}>Loading...</p>
        ) : orders.length === 0 ? (
          <p className={styles.message}>No orders found.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr className={styles.tableHeader}>
                <th className={styles.th}>Order ID</th>
                <th className={styles.th}>Total</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className={styles.tableRow}>
                  <td className={styles.td}>{order._id}</td>
                  <td className={styles.td}>₹{order.totalPrice.toFixed(2)}</td>
                  <td className={styles.td}>{order.status || "Processing"}</td>
                  <td className={styles.td}>
                    {new Date(order.createdAt).toLocaleString()}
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

export default MyOrdersPage;
