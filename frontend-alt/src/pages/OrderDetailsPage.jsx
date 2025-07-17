import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/axios';
import { toast } from 'react-hot-toast';

const OrderDetailsPage = () => {
  const { id } = useParams(); // order ID from URL
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = JSON.parse(localStorage.getItem('userInfo'))?.token;
        if (!token) {
          toast.error('User not authenticated');
          return;
        }

        const { data } = await API.get(`/orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrder(data);
        setLoading(false);
      } catch (err) {
        toast.error('Failed to load order details');
        console.error(err);
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) return <p className="text-center mt-4">Loading order...</p>;
  if (!order) return <p className="text-center mt-4">No order found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
      <div className="bg-white shadow-md rounded-lg p-4 mb-6">
        <p><strong>Order ID:</strong> {order._id}</p>
        <p><strong>Customer:</strong> {order.user?.name}</p>
        <p><strong>Email:</strong> {order.user?.email}</p>
        <p><strong>Shipping Address:</strong> {order.shippingAddress?.address}, {order.shippingAddress?.city}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
        <p><strong>Status:</strong> {order.isPaid ? 'Paid' : 'Pending'}</p>
      </div>

      <h3 className="text-xl font-semibold mb-2">Items:</h3>
      <div className="bg-white shadow-md rounded-lg p-4">
        {order.orderItems.map((item, index) => (
          <div key={index} className="border-b py-2 flex justify-between">
            <span>{item.name} x {item.qty}</span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}
        <div className="text-right mt-4 font-bold">
          Total: ₹{order.totalPrice}
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
