import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (formData.email && formData.password) {
      alert(`Welcome back! Logging in as ${formData.email}`);
      navigate('/dashboard');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="container fade-in">
      <div className="form-container">
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Welcome Back</h1>
            <p style={{ color: '#666' }}>Sign in to your student account</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              Sign In
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <p style={{ color: '#666' }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>
                Sign up here
              </Link>
            </p>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <Link to="/dashboard" className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
              Continue as Guest
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;