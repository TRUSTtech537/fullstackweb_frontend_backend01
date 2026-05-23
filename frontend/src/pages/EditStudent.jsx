import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

import API from '../api';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    department: '',
    marks: ''
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await API.get(`/students/${id}`);
        setForm({
          full_name: res.data.full_name,
          department: res.data.department,
          marks: res.data.marks
        });
      } catch (err) {
        setError('Unable to load student data');
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.full_name || !form.department || !form.marks) {
      alert('Please fill all fields');
      return;
    }

    try {
      await API.put(`/students/${id}`, form);
      navigate('/students');
    } catch (err) {
      alert('Unable to update student');
    }
  };

  if (loading) {
    return (
      <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/60">
        <p className="text-slate-600">Loading student...</p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/60">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600">Student management</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Edit Student</h1>
        </div>
        <Link to="/students" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-slate-900">
          Back to students
        </Link>
      </div>

      {error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Full name</span>
            <input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="Student name"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Department</span>
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="Department"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Marks</span>
            <input
              name="marks"
              value={form.marks}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              placeholder="Marks"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Save changes
          </button>
        </form>
      )}
    </div>
  );
}

export default EditStudent;
