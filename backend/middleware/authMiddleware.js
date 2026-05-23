/*
  Middleware checks JWT token before accessing protected routes
*/

const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = (req, res, next) => {

  // Read token from frontend request headers
  const token = req.headers.authorization;

  // If no token exists
  if (!token) {
    return res.status(401).json({
      message: 'No token provided'
    });
  }

  try {

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save decoded user data
    req.user = decoded;

    // Continue to next function
    next();

  } catch (error) {

    return res.status(401).json({
      message: 'Invalid token'
    });

  }

};