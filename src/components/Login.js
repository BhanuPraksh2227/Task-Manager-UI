import { useState } from 'react';
import { login } from '../api/authAPI';
import { useNavigate, Link } from 'react-router-dom';
import './AuthForm.css';

export default function Login({ setAuth }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await login(form);
      localStorage.setItem('token', response.data.token); // <-- Set token here
      setAuth(true);
      navigate('/home');
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };

  return (
    <div className="auth-form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
      <div className="auth-link">
        Don&apos;t have an account?
        <Link to="/register">Register</Link>
      </div>
    </div>
  );
}