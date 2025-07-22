const express = require('express');
const router = express.Router();

// Controller functions
const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  createBookReview,
} = require('../controllers/bookController');

// Middleware for authentication and authorization
const { protect, admin } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/books
 * @desc    Fetch all books
 * @access  Public
 * 
 * @route   POST /api/books
 * @desc    Create a new book
 * @access  Private/Admin
 */
router.route('/').get(getBooks).post(protect, admin, createBook);

/**
 * @route   GET /api/books/:id
 * @desc    Fetch a single book by ID
 * @access  Public
 * 
 * @route   PUT /api/books/:id
 * @desc    Update book details
 * @access  Private/Admin
 * 
 * @route   DELETE /api/books/:id
 * @desc    Delete a book
 * @access  Private/Admin
 */
router
  .route('/:id')
  .get(getBookById)
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

/**
 * @route   POST /api/books/:id/reviews
 * @desc    Add a review to a book
 * @access  Private
 */
router.route('/:id/reviews').post(protect, createBookReview);

module.exports = router;
