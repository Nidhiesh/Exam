// Legacy code removed
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'student' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password, formData.role);
      if (formData.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      alert('Login failed: ' + err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Login</h1>
        <form className="login-form" onSubmit={onSubmit}>
          <div className="form-group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="Email"
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={onChange}
              placeholder="Password"
              required
              className="form-input"
            />
          </div>
          <div className="form-group">
            <select name="role" value={formData.role} onChange={onChange} className="form-select" style={{ width: '100%', padding: '10px', marginBottom: '10px' }}>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
        <p className="login-link">Don't have an account? <Link to="/signup">Register</Link></p>
      </div>
    </div>
  );
};

export default Login;