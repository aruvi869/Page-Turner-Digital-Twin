const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');
const Book = require('../models/bookModel');

// ✅ Add order + check and update inventory
const addOrderItems = asyncHandler(async (req, res) => {
  let { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  // Check if all items exist and have enough stock
  for (let item of orderItems) {
    const book = await Book.findById(item.book || item._id);
    if (!book) {
      res.status(404);
      throw new Error(`Book not found: ${item.name || item.title}`);
    }
    if (book.countInStock < item.qty) {
      res.status(400);
      throw new Error(`Not enough stock for: ${book.title}`);
    }
  }

  // Deduct stock
  for (let item of orderItems) {
    const book = await Book.findById(item.book || item._id);
    book.countInStock -= item.qty;
    await book.save();
  }

  const formattedItems = orderItems.map((item) => ({
    name: item.name || item.title,
    qty: item.qty,
    image: item.image || '',
    price: item.price,
    book: item.book || item._id,
  }));

  const order = new Order({
    user: req.user._id,
    orderItems: formattedItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// ✅ Get all orders (admin)
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email');
  res.json(orders);
});

// ✅ Get my orders
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// ✅ Get single order by ID
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (
    order.user._id.toString() !== req.user._id.toString() &&
    !req.user.isAdmin
  ) {
    res.status(401);
    throw new Error('Not authorized to view this order');
  }

  res.json(order);
});

// ✅ Update order status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = status || order.status;
  const updated = await order.save();
  res.json(updated);
});

module.exports = {
  addOrderItems,
  getOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
};
const PDFDocument = require('pdfkit');

const exportOrderPDF = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=order-${order._id}.pdf`);
  doc.pipe(res);

  // Header
  doc.fontSize(20).text('Order Summary', { align: 'center' }).moveDown();
  doc.fontSize(12).text(`Order ID: ${order._id}`);
  doc.text(`User: ${order.user.name} (${order.user.email})`);
  doc.text(`Status: ${order.status}`);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`).moveDown();

  // Shipping
  doc.fontSize(14).text('Shipping Address');
  const { address, city, postalCode, country } = order.shippingAddress;
  doc.fontSize(12).text(`${address}, ${city}, ${postalCode}, ${country}`).moveDown();

  // Items
  doc.fontSize(14).text('Ordered Items');
  order.orderItems.forEach((item, index) => {
    doc.fontSize(12).text(
      `${index + 1}. ${item.name} - Qty: ${item.qty} x ₹${item.price} = ₹${item.qty * item.price}`
    );
  });

  doc.moveDown().fontSize(14).text(`Total Price: ₹${order.totalPrice}`, { align: 'right' });

  doc.end(); // stream ends here
});
