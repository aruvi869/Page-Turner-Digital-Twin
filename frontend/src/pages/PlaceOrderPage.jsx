import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import styles from './PlaceOrderPage.module.css';
import BackButton from '../components/BackButton'; // ✅ NEW

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    shippingAddress,
    paymentMethod,
    clearCart,
  } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxPrice = 0;
  const shippingPrice = 0;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);

  const placeOrder = async () => {
    if (
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.postalCode ||
      !shippingAddress.country
    ) {
      toast.error('Please complete your shipping address before placing the order.');
      return;
    }

    if (!paymentMethod) {
      toast.error('Please select a payment method.');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty.');
      return;
    }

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
          itemsPrice,
          taxPrice,
          shippingPrice,
          totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      toast.success('Order placed successfully');
      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (error) {
      console.error('Place order error:', error);
      toast.error(
        error?.response?.data?.message || 'Failed to place order. Please try again.'
      );
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        <BackButton /> {/* ✅ NEW */}
        <h2 className={styles.heading}>Review Your Order</h2>

        {/* 🛒 Items */}
        <div className={styles.card}>
          <h3 className={styles.subheading}>📚 Items</h3>
          {cartItems.map((item) => (
            <div key={item._id} className={styles.itemRow}>
              <div>
                <p className={styles.itemTitle}>{item.title}</p>
                <p className={styles.itemInfo}>
                  {item.qty} × ₹{item.price.toFixed(2)} ={' '}
                  <span className={styles.itemTotal}>
                    ₹{(item.qty * item.price).toFixed(2)}
                  </span>
                </p>
              </div>
            </div>
          ))}
          <div className={styles.totalRow}>
            Total: {formatCurrency(itemsPrice)}
          </div>
        </div>

        {/* 📦 Shipping Address */}
        <div className={styles.card}>
          <h3 className={styles.subheading}>📦 Shipping Address</h3>
          <p>{shippingAddress.address}</p>
          <p>{shippingAddress.city}, {shippingAddress.postalCode}</p>
          <p>{shippingAddress.country}</p>
        </div>

        {/* 💳 Payment & Summary */}
        <div className={styles.card}>
          <h3 className={styles.subheading}>💳 Payment & Summary</h3>
          <p>Payment Method: <strong>{paymentMethod}</strong></p>
          <div className={styles.summary}>
            <p>Items: {formatCurrency(itemsPrice)}</p>
            <p>Shipping: {formatCurrency(shippingPrice)}</p>
            <p>Tax: {formatCurrency(taxPrice)}</p>
            <hr />
            <p className={styles.finalTotal}>
              Total: {formatCurrency(totalPrice)}
            </p>
          </div>
        </div>

        <button onClick={placeOrder} className={styles.button}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
