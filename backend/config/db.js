/*
  Database connection file
  This file connects Node.js with MySQL database
*/

const mysql = require('mysql2');
require('dotenv').config();

// Create database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Export database object
module.exports = db;