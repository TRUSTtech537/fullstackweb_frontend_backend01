import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import API from '../api';

function Students() {

  const [students, setStudents] = useState([]);

  // Fetch students from backend
  const fetchStudents = async () => {

    const res = await API.get('/students');

    setStudents(res.data);

  };

  // Run when page loads
  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const deleteStudent = async (id) => {

    await API.delete(`/students/${id}`);

    fetchStudents();

  };

  return (
    <div>

      <h1>Students List</h1>

      <Link to='/add-student'>
        Add Student
      </Link>

      <table border='1' cellPadding='10'>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.id}</td>
              <td>{student.full_name}</td>
              <td>{student.department}</td>
              <td>{student.marks}</td>

              <td>

                <button
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );

}

export default Students;