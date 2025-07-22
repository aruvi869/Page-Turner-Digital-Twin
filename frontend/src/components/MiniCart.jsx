// src/components/MiniCart.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import styles from './MiniCart.module.css';

const MiniCart = () => {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>🛒 Cart Preview</h3>
      {cartItems.length === 0 ? (
        <p>No items</p>
      ) : (
        <ul className={styles.list}>
          {cartItems.map((item) => (
            <li key={item._id} className={styles.listItem}>
              {item.title} × {item.qty}
            </li>
          ))}
        </ul>
      )}
      <div className={styles.total}>Total: ₹{total}</div>
      <button
        onClick={() => navigate("/cart")}
        className={styles.viewCartButton}
      >
        View Cart
      </button>
    </div>
  );
};

export default MiniCart;
