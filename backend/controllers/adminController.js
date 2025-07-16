const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');
const User = require('../models/userModel');
const Book = require('../models/bookModel');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Admin
const getDashboardStats = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalBooks = await Book.countDocuments();

  const orders = await Order.find({}).sort({ createdAt: 1 });
  const categoryCounts = await Book.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 }
      }
    }
  ]);

  res.json({
    totalOrders,
    totalUsers,
    totalBooks,
    salesTrend: orders.map((order) => ({
      date: order.createdAt,
      total: order.totalPrice
    })),
    categoryDistribution: categoryCounts
  });
});

module.exports = { getDashboardStats };
