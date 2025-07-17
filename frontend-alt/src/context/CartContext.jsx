import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast'; // ✅ For notifications

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    const savedAddress = localStorage.getItem('shippingAddress');
    const savedPayment = localStorage.getItem('paymentMethod');

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedAddress) setShippingAddress(JSON.parse(savedAddress));
    if (savedPayment) setPaymentMethod(savedPayment);
  }, []);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
  }, [shippingAddress]);

  useEffect(() => {
    localStorage.setItem('paymentMethod', paymentMethod);
  }, [paymentMethod]);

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
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const saveShippingAddress = (address) => {
    setShippingAddress(address);
  };

  const savePaymentMethod = (method) => {
    setPaymentMethod(method);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        shippingAddress,
        paymentMethod,
        setPaymentMethod,
        saveShippingAddress,
        savePaymentMethod,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartContext };
