import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import "./Signup.css";

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [success, setSuccess] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      setSuccess('Registration successful! Redirecting to dashboard...');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Register</h1>
        {success && <p className="success-message">{success}</p>}
        <form className="login-form" onSubmit={onSubmit}>

          <div className="form-group">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="Name"
              required
              className="form-input"
            />
          </div>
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
            <select name="role" value={formData.role} onChange={onChange} className="form-select">
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Register</button>
        </form>
        <p className="login-link">Already have an account? <Link to="/signin">Login</Link></p>
      </div>
    </div>
  );
};

export default Signup;