/*
  Student Routes
*/

const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
  getStudents,
  getStudent,
  addStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');

// Get all students
router.get('/', authMiddleware, getStudents);

// Get single student
router.get('/:id', authMiddleware, getStudent);

// Add student
router.post('/', authMiddleware, addStudent);

// Update student
router.put('/:id', authMiddleware, updateStudent);

// Delete student
router.delete('/:id', authMiddleware, deleteStudent);

module.exports = router;