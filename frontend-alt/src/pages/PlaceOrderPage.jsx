import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const { cartItems, shippingAddress, paymentMethod, clearCart } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext); // ✅ FIXED

  const placeOrder = async () => {
    try {
      const { data } = await axios.post(
        '/api/orders',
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
          itemsPrice: cartItems.reduce((acc, item) => acc + item.price * item.qty, 0),
          taxPrice: 0,
          shippingPrice: 0,
          totalPrice: cartItems.reduce((acc, item) => acc + item.price * item.qty, 0),
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`, // ✅ FIXED
          },
        }
      );

      toast.success('Order placed successfully');
      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (error) {
      console.error(error);
      toast.error(
        error?.response?.data?.message || 'Failed to place order. Please try again.'
      );
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Review Your Order</h2>
      {cartItems.map((item) => (
        <div key={item._id} className="flex justify-between items-center py-2 border-b">
          <span>{item.title}</span>
          <span>{item.qty} x ₹{item.price}</span>
        </div>
      ))}
      <div className="mt-4">
        <button
          onClick={placeOrder}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
