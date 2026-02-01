import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Login() {
  const [formData, setFormData] = useState({
    userId: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
    alert('Login successful! (Demo - no backend connected)');
  };

  return (
    <>
      <Navbar />
      <div className="container py-5" style={{ maxWidth: '400px' }}>
        <div className="text-center mb-5">
          <h1>Log in</h1>
          <p className="text-muted">
            Login to your Zerodha account
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="userId" className="form-label">User ID or Email</label>
            <input
              type="text"
              className="form-control"
              id="userId"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              placeholder="Enter your user ID or email"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
            Log in
          </button>

          <div className="text-center mb-2">
            <a href="#" className="text-muted small">Forgot user ID or password?</a>
          </div>

          <p className="text-center text-muted small">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Login;
