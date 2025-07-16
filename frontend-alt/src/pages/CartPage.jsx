// src/pages/CartPage.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <div>
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="border p-4 mb-2 rounded flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>₹{item.price} x {item.qty} = ₹{item.price * item.qty}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      −
                    </button>
                    <span className="font-semibold">{item.qty}</span>
                    <button
                      onClick={() => increaseQty(item._id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-4 font-bold text-xl">Total: ₹{total}</div>

            <button
              onClick={() => navigate("/checkout")}
              className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CartPage;
