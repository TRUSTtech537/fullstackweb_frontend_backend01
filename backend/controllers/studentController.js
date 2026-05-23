/*
  Student Controller
  Handles CRUD operations
*/

const db = require('../config/db');

exports.getStudents = (req, res) => {

  db.query('SELECT * FROM students', (err, results) => {

    if (err) {
      return res.status(500).json({
        message: 'Error loading students'
      });
    }

    res.json(results);

  });

};

exports.getStudent = (req, res) => {

  const { id } = req.params;

  db.query('SELECT * FROM students WHERE id=?', [id], (err, results) => {

    if (err) {
      return res.status(500).json({
        message: 'Error loading student'
      });
    }

    if (!results.length) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.json(results[0]);

  });

};

exports.addStudent = (req, res) => {

  const { full_name, department, marks } = req.body;

  db.query(
    'INSERT INTO students(full_name,department,marks) VALUES(?,?,?)',
    [full_name, department, marks],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: 'Error adding student'
        });
      }

      res.json({
        message: 'Student added successfully'
      });

    }
  );

};

exports.updateStudent = (req, res) => {

  const { id } = req.params;
  const { full_name, department, marks } = req.body;

  db.query(
    'UPDATE students SET full_name=?, department=?, marks=? WHERE id=?',
    [full_name, department, marks, id],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: 'Error updating student'
        });
      }

      res.json({
        message: 'Student updated successfully'
      });

    }
  );

};

exports.deleteStudent = (req, res) => {

  const { id } = req.params;

  db.query(
    'DELETE FROM students WHERE id=?',
    [id],
    (err) => {

      if (err) {
        return res.status(500).json({
          message: 'Error deleting student'
        });
      }

      res.json({
        message: 'Student deleted successfully'
      });

    }
  );

};