/**
 * Login Page
 * User authentication interface
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Form from '../components/Form';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');

  const formFields = [
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      placeholder: 'Enter your email',
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      required: true,
      placeholder: 'Enter your password',
    },
  ];

  const handleSubmit = async (formData) => {
    setErrorMessage('');
    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Redirect based on role
      const user = result.data.data.user;
      const routes = {
        admin: '/admin',
        faculty: '/faculty',
        student: '/student',
      };
      navigate(routes[user.role] || '/');
    } else {
      setErrorMessage(result.error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">University ERP System</h1>
        <h2 className="login-subtitle">Login to Your Account</h2>

        {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

        <Form fields={formFields} onSubmit={handleSubmit} loading={loading} submitLabel="Login" />

        <p className="login-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
