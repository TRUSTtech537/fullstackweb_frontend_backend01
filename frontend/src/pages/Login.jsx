import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import API from '../api';
import { AuthContext } from '../context/AuthContext';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post('/auth/login', {
        email,
        password
      });

      login(res.data.user, res.data.token);

      navigate('/dashboard');

    } catch (error) {

      alert('Login failed');

    }

  };

  return (
    <div>

      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type='submit'>
          Login
        </button>

      </form>

      <br />

      <Link to='/register'>
        Register
      </Link>

    </div>
  );

}

export default Login;