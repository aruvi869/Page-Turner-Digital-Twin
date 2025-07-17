import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import styles from "./CartPage.module.css";

const CartPage = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <Layout>
      <div className={styles.container}>
        <h2 className={styles.title}>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className={styles.empty}>No items in cart.</p>
        ) : (
          <>
            <div className={styles.itemsList}>
              {cartItems.map((item) => (
                <div key={item._id} className={styles.cartItem}>
                  <div className={styles.itemDetails}>
                    <h3 className={styles.itemTitle}>{item.title}</h3>
                    <p className={styles.itemPrice}>
                      ₹{item.price.toFixed(2)} × {item.qty} = ₹{(item.price * item.qty).toFixed(2)}
                    </p>
                    <div className={styles.qtyControls}>
                      <button
                        onClick={() => decreaseQty(item._id)}
                        className={styles.qtyBtn}
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        −
                      </button>
                      <span className={styles.qtyValue}>{item.qty}</span>
                      <button
                        onClick={() => increaseQty(item._id)}
                        className={styles.qtyBtn}
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className={styles.removeBtn}
                    aria-label={`Remove ${item.title} from cart`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.totalSection}>
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className={styles.checkoutBtn}
              disabled={cartItems.length === 0}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </Layout>
  );
};

export default CartPage;
