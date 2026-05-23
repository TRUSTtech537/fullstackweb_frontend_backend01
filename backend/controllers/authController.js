/*
  Authentication Controller
  Handles registration and login
*/

const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {

  // Get data from frontend
  const { name, email, password, role } = req.body;

  // Encrypt password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save user into database
  db.query(
    'INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',
    [name, email, hashedPassword, role],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: 'Registration failed'
        });
      }

      res.json({
        message: 'User registered successfully'
      });

    }
  );

};

exports.login = (req, res) => {

  const { email, password } = req.body;

  // Check if user exists
  db.query(
    'SELECT * FROM users WHERE email=?',
    [email],
    async (err, results) => {

      if (err || results.length === 0) {
        return res.status(400).json({
          message: 'Invalid credentials'
        });
      }

      const user = results[0];

      // Compare password
      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(400).json({
          message: 'Invalid credentials'
        });
      }

      // Create token
      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: '1d'
        }
      );

      // Send token and user data
      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          role: user.role
        }
      });

    }
  );

};