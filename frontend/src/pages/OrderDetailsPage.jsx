import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/axios';
import { toast } from 'react-hot-toast';
import confetti from 'canvas-confetti';
import styles from '../pages/OrderDetailsPage.module.css';
import BackButton from '../components/BackButton';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatAddress = (addressObj) => {
    if (!addressObj || Object.keys(addressObj).length === 0) return 'Not provided';
    const { address, city, postalCode, country } = addressObj;
    return [address, city, postalCode, country].filter(Boolean).join(', ');
  };

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = JSON.parse(localStorage.getItem('userInfo'))?.token;
        if (!token) {
          toast.error('User not authenticated');
          return;
        }

        const { data } = await API.get(`/orders/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setOrder(data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  useEffect(() => {
    if (order) {
      const redirectKey = `redirected_order_${order._id}`;
      const alreadyRedirected = sessionStorage.getItem(redirectKey);

      if (!alreadyRedirected) {
        // 🎉 Trigger confetti
        confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 } });

        // Mark as redirected
        sessionStorage.setItem(redirectKey, 'true');

        // Redirect after 5 seconds
        const timeout = setTimeout(() => {
          navigate('/thankyou');
        }, 5000);

        return () => clearTimeout(timeout);
      }
    }
  }, [order, navigate]);

  if (loading) {
    return (
      <div className={styles.loadingWrapper}>
        <p>📦 Fetching your fake order...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className={styles.loadingWrapper}>
        <p className={styles.errorText}>❌ No order found.</p>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        {/* 🧾 Order Summary */}
         <BackButton />
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>🧾 Order Summary</h2>
          <div className={styles.infoText}>
            <p><strong>🆔 Order ID:</strong> {order._id}</p>
            <p><strong>📅 Ordered On:</strong> {formatDate(order.createdAt)}</p>
            <p><strong>👤 Customer:</strong> {order.user?.name || 'N/A'}</p>
            <p><strong>📧 Email:</strong> {order.user?.email || 'N/A'}</p>
            <p><strong>🚚 Shipping:</strong> {formatAddress(order.shippingAddress)}</p>
            <p><strong>💳 Payment:</strong> {order.paymentMethod || 'N/A'}</p>
            <p>
              <strong>📦 Payment Status:</strong>{' '}
              <span className={order.isPaid ? styles.success : styles.warning}>
                {order.isPaid ? `Paid on ${formatDate(order.paidAt)}` : 'Pending'}
              </span>
            </p>
            <p>
              <strong>📬 Delivery Status:</strong>{' '}
              <span className={order.isDelivered ? styles.success : styles.warning}>
                {order.isDelivered ? `Delivered on ${formatDate(order.deliveredAt)}` : 'Not Delivered'}
              </span>
            </p>
          </div>
        </div>

        {/* 📚 Ordered Items */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>📚 Ordered Items</h3>
          <div className={styles.itemsList}>
            {order.orderItems.map((item, idx) => (
              <div key={idx} className={styles.orderItem}>
                <div className={styles.itemDetails}>
                  <p className={styles.itemTitle}>{item.name}</p>
                  <p className={styles.itemQty}>
                    {item.qty} × ₹{item.price.toFixed(2)} ={' '}
                    <span className={styles.price}>
                      ₹{(item.qty * item.price).toFixed(2)}
                    </span>
                  </p>
                </div>
              </div>
            ))}
            <div className={styles.totalText}>
              Total: {formatCurrency(order.totalPrice)}
            </div>
          </div>
        </div>

        <p className={styles.redirectText}>
          🎉 Redirecting you to the Thank You page...
        </p>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
