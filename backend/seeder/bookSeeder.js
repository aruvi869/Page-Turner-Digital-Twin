const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('../models/bookModel');
const connectDB = require('../config/db');
const books = require('../data/books');

dotenv.config();
connectDB();

const seedBooks = async () => {
  try {
    await Book.deleteMany();
    await Book.insertMany(books);
    console.log('✅ Books seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedBooks();
