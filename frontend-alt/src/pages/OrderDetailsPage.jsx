// src/pages/OrderDetailsPage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

const OrderDetailsPage = () => {
  const { id } = useParams();
  const { userInfo } = useAuth();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`, {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setOrder(data);
      } catch (err) {
        console.error("❌ Failed to fetch order:", err);
      }
    };

    fetchOrder();
  }, [id, userInfo]);

  if (!order) return <Layout><p>Loading order details...</p></Layout>;

  return (
    <Layout>
      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Order #{order._id}</h2>
        <div className="space-y-2">
          <p><strong>Shipping:</strong> {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}, {order.shippingAddress?.country}</p>
          <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
          <p><strong>Total:</strong> ₹{order.totalPrice}</p>
          <p><strong>Status:</strong> Order placed successfully</p>
        </div>

        <hr className="my-4" />

        <h3 className="text-xl font-semibold mb-2">Order Items</h3>
        <ul>
          {order.orderItems.map((item, idx) => (
            <li key={idx} className="mb-2">
              {item.qty} × {item.name} — ₹{item.qty * item.price}
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default OrderDetailsPage;
