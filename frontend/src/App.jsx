/*
  Main React Routes
*/

import { Routes, Route, Link } from 'react-router-dom';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Students from './pages/Students.jsx';
import AddStudent from './pages/AddStudent.jsx';
import EditStudent from './pages/EditStudent.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <header className="mb-8 flex flex-col gap-4 rounded-[2rem] bg-white/95 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-600">Student Management</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Professional student portal</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3">
            <Link to='/' className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">Login</Link>
            <Link to='/register' className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-slate-900">Register</Link>
            <Link to='/dashboard' className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-slate-900">Dashboard</Link>
            <Link to='/students' className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-slate-900">Students</Link>
            <Link to='/add-student' className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100">Add Student</Link>
          </nav>
        </header>

        <main className="space-y-6">
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route
              path='/dashboard'
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path='/students'
              element={
                <ProtectedRoute>
                  <Students />
                </ProtectedRoute>
              }
            />
            <Route
              path='/add-student'
              element={
                <ProtectedRoute>
                  <AddStudent />
                </ProtectedRoute>
              }
            />
            <Route
              path='/students/:id/edit'
              element={
                <ProtectedRoute>
                  <EditStudent />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );

}

export default App;