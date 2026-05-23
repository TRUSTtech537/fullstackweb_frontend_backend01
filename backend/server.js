/*
  Main backend server
*/

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Allow frontend requests
app.use(cors());

// Read JSON data
app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Student routes
app.use('/api/students', studentRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Backend Running');
});

// Start server
app.listen(process.env.PORT, () => {
  console.log('Server running on port ' + process.env.PORT);
});