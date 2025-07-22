const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const chalk = require('chalk');
const cors = require('cors');

// Load .env from the project root
dotenv.config({ path: '../.env' });

const userRoutes = require('./routes/userRoutes');
const bookRoutes = require('./routes/bookRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes'); // ✅ Added

const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:6010', // ✅ Update if frontend port changes
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.options('*', cors());

// ✅ API Routes
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/feedbacks', feedbackRoutes); // ✅ New feedback route

// ✅ Error Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then((conn) => {
    console.log(chalk.green(`✅ MongoDB Connected: ${conn.connection.host}`));
    app.listen(PORT, () => {
      console.log(chalk.blue(`✅ Server running on http://localhost:${PORT}`));
    });
  })
  .catch((err) => {
    console.error(chalk.red(`❌ MongoDB Error: ${err.message}`));
    process.exit(1);
  });

process.on('unhandledRejection', (err) => {
  console.error(chalk.red(`❌ Unhandled Rejection: ${err.message}`));
  process.exit(1);
});
