/**
 * Register Page
 * New user registration interface
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Form from '../components/Form';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');

  const formFields = [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      required: true,
      placeholder: 'Enter your first name',
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      required: true,
      placeholder: 'Enter your last name',
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      placeholder: 'Enter your email',
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      required: true,
      placeholder: 'Enter 10-digit phone number',
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      required: true,
      placeholder: 'Enter a strong password (min 6 chars)',
    },
    {
      name: 'role',
      label: 'User Type',
      type: 'select',
      required: true,
      options: [
        { value: 'student', label: 'Student' },
        { value: 'faculty', label: 'Faculty' },
      ],
    },
  ];

  const handleSubmit = async (formData) => {
    setErrorMessage('');
    const result = await register(formData);

    if (result.success) {
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } else {
      setErrorMessage(result.error);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1 className="register-title">University ERP System</h1>
        <h2 className="register-subtitle">Create Your Account</h2>

        {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

        <Form
          fields={formFields}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Register"
        />

        <p className="register-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
