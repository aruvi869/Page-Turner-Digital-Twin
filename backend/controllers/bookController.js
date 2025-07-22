const asyncHandler = require('express-async-handler');
const Book = require('../models/bookModel');

// GET /api/books
const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({}).sort({ createdAt: -1 });
  res.json(books);
});

// GET /api/books/:id
const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (book) {
    res.json(book);
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// POST /api/books
const createBook = asyncHandler(async (req, res) => {
  const {
    title,
    author,
    description,
    category,
    price,
    countInStock,
    coverImage,
  } = req.body;

  const book = new Book({
    title,
    author,
    description,
    category,
    price,
    countInStock,
    coverImage,
    createdBy: req.user ? req.user._id : null,
  });

  const createdBook = await book.save();
  res.status(201).json(createdBook);
});

// PUT /api/books/:id
const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.description = req.body.description || book.description;
    book.category = req.body.category || book.category;
    book.price = req.body.price || book.price;
    book.countInStock = req.body.countInStock || book.countInStock;
    book.coverImage = req.body.coverImage || book.coverImage;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// DELETE /api/books/:id
const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    await Book.deleteOne({ _id: book._id });
    res.status(200).json({ message: 'Book removed successfully' });
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// POST /api/books/:id/reviews
const createBookReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const book = await Book.findById(req.params.id);

  if (book) {
    if (!book.reviews) {
      book.reviews = [];
    }

    const alreadyReviewed = book.reviews.find(
      (r) => r.user?.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('Book already reviewed');
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    book.reviews.push(review);
    book.numReviews = book.reviews.length;
    book.rating =
      book.reviews.length > 0
        ? book.reviews.reduce((acc, r) => acc + r.rating, 0) / book.reviews.length
        : 0;

    await book.save();
    res.status(201).json({ message: 'Review added' });
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  createBookReview,
};
