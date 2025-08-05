const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const chalk = require('chalk');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path'); // ✅ Needed to serve static files

const app = express();

// ✅ Load environment variables
dotenv.config();

// ✅ Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ CORS setup for dev and ngrok/public deploys
const allowedOrigins = [
  'http://localhost:3000',
  'https://page-turner-2.vercel.app', // Optional if still testing with separate frontend
];
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('CORS not allowed from this origin: ' + origin));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ✅ API Routes
const userRoutes = require('./routes/userRoutes');
const bookRoutes = require('./routes/bookRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/feedbacks', feedbackRoutes);

// ✅ Serve static files from frontend (React build)
const __dirnameFull = path.resolve(); // needed for ES5-style __dirname
app.use(express.static(path.join(__dirnameFull, '../frontend/dist'))); // Vite users
// If using CRA: '../frontend/build'

// ✅ Catch-all: serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirnameFull, '../frontend/dist/index.html'));
});

// ✅ Error Middleware
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

// ✅ Connect Mongo + Start Server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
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
