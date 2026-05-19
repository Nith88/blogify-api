// src/middleware/auth.middleware.js

const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    // 1. Get token from cookies
    const token = req.cookies.token;

    // 2. If no token, reject request
    if (!token) {
      return res.status(401).json({
        success: false,
        error: { message: 'No token, authorization denied' }
      });
    }

    // 3. Verify the token signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach user info to request
    req.user = decoded;

    // 5. Pass control to next middleware/controller
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: { message: 'Invalid or expired token' }
    });
  }
};

module.exports = protect;
