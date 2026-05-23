import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import API from '../api';

function AddStudent() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    department: '',
    marks: ''
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    // Frontend validation
    if (
      !form.full_name ||
      !form.department ||
      !form.marks
    ) {

      alert('All fields required');

      return;

    }

    await API.post('/students', form);

    navigate('/students');

  };

  return (
    <div>

      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>

        <input
          name='full_name'
          placeholder='Full Name'
          onChange={handleChange}
        />

        <br /><br />

        <input
          name='department'
          placeholder='Department'
          onChange={handleChange}
        />

        <br /><br />

        <input
          name='marks'
          placeholder='Marks'
          onChange={handleChange}
        />

        <br /><br />

        <button type='submit'>
          Save Student
        </button>

      </form>

    </div>
  );

}

export default AddStudent;