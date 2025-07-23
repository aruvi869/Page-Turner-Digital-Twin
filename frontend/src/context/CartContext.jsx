// src/context/CartContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

// Create the context
const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => useContext(CartContext);

// Provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    const savedShipping = localStorage.getItem('shippingAddress');
    const savedPayment = localStorage.getItem('paymentMethod');

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedShipping) setShippingAddress(JSON.parse(savedShipping));
    if (savedPayment) setPaymentMethod(savedPayment);
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
  }, [shippingAddress]);

  useEffect(() => {
    localStorage.setItem('paymentMethod', paymentMethod);
  }, [paymentMethod]);

  // Cart functions
  const addToCart = (book, qty = 1) => {
    const exists = cartItems.find((item) => item._id === book._id);
    if (exists) {
      setCartItems(
        cartItems.map((item) =>
          item._id === book._id ? { ...item, qty: item.qty + qty } : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...book, qty }]);
    }
    toast.success(`${book.title} added to cart`);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item._id !== id));
    toast.success('Removed from cart');
  };

  const clearCart = () => setCartItems([]);

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item._id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item._id === id ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 } : item
      )
    );
  };

  const saveShippingAddress = (address) => {
  setShippingAddress(address);
  localStorage.setItem('shippingAddress', JSON.stringify(address));
};
  const savePaymentMethod = (method) => setPaymentMethod(method);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQty,
        decreaseQty,
        shippingAddress,
        saveShippingAddress,
        paymentMethod,
        savePaymentMethod,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Default export for context (optional)
export { CartContext };
