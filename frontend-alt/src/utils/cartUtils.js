// src/utils/cartUtils.js
export const getCartItems = () => {
  const stored = localStorage.getItem('cartItems');
  return stored ? JSON.parse(stored) : [];
};

export const addToCart = (book) => {
  let items = getCartItems();
  const existing = items.find((item) => item._id === book._id);
  if (existing) {
    items = items.map((item) =>
      item._id === book._id ? { ...item, qty: item.qty + 1 } : item
    );
  } else {
    items.push({ ...book, qty: 1 });
  }
  localStorage.setItem('cartItems', JSON.stringify(items));
};

export const removeFromCart = (id) => {
  const items = getCartItems().filter((item) => item._id !== id);
  localStorage.setItem('cartItems', JSON.stringify(items));
};
