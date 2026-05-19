// src/index.js
// Make sure dotenv is configured at the very top
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Import main router
const mainRouter = require('./routes');

// Import error handler
const errorHandler = require('./middleware/errorHandler');

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser()); // ✅ CRITICAL: Initialize cookie parser

// Optional root route (allowed)
app.get('/', (req, res) => {
  res.send('Welcome to the Blogify API!');
});

// ✅ SINGLE entry point for all routes
app.use('/api/v1', mainRouter);

// ✅ Error handling (must be last)
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    // Connect to database first
    await connectDB();
    
    // Then start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();