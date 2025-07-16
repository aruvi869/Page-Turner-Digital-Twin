import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/axios';
import { useState } from 'react';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const { cartItems, shippingAddress, paymentMethod, clearCart } = useCart();
  const { userInfo } = useAuth();
  const [placing, setPlacing] = useState(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePlaceOrder = async () => {
    if (placing) return;
    setPlacing(true);

    try {
      const { data } = await API.post(
        '/orders',
        {
          orderItems: cartItems.map((item) => ({
            name: item.title,
            qty: item.qty,
            image: item.coverImage,
            price: item.price,
            book: item._id,
          })),
          shippingAddress,
          paymentMethod,
          totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      if (!data || !data._id) {
        throw new Error('Invalid order response from server');
      }

      alert('✅ Your order has been placed!');
      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Unknown error';
      console.error('❌ Order creation failed:', message);
      alert(`❌ Failed to place order: ${message}`);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Review & Place Order</h2>

      <div className="mb-4">
        <h4 className="font-semibold">Shipping:</h4>
        <p>
          {shippingAddress.address}, {shippingAddress.city},{' '}
          {shippingAddress.postalCode}, {shippingAddress.country}
        </p>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Payment:</h4>
        <p>{paymentMethod}</p>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold">Items:</h4>
        {cartItems.map((item) => (
          <p key={item._id}>
            {item.title} × {item.qty} = ₹{item.qty * item.price}
          </p>
        ))}
      </div>

      <div className="font-bold mb-4">Total: ₹{totalPrice}</div>

      <button
        onClick={handlePlaceOrder}
        className="bg-green-600 text-white px-4 py-2 rounded"
        disabled={placing}
      >
        {placing ? 'Placing Order...' : 'Place Order'}
      </button>
    </div>
  );
};

export default PlaceOrderPage;
