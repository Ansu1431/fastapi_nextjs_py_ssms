'use client';

import React, { useState } from 'react';
import axios from 'axios';
import './LoginForm.css';

interface LoginFormProps {
  onLoginSuccess: (email: string, token: string) => void;
}

export default function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setIsError(false);

    try {
      const endpoint = isLogin ? `${API_URL}/login` : `${API_URL}/register`;
      const response = await axios.post(endpoint, formData);
      
      if (response.data.success) {
        if (isLogin) {
          // Login successful
          const { token, user } = response.data.data;
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          onLoginSuccess(user.email, token);
        } else {
          // Registration successful
          setMessage('Registration successful! Please login.');
          setIsError(false);
          setIsLogin(true); // Switch to login form after successful registration
          setFormData({ email: '', password: '' }); // Clear form
        }
      }
    } catch (error: any) {
      setIsError(true);
      const errorMessage = error.response?.data?.error || error.response?.data?.message || 'An unknown error occurred';
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
        </button>
        
        <p onClick={() => {
          setIsLogin(!isLogin);
          setMessage('');
          setIsError(false);
        }}>
          {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
        </p>
        
        {message && (
          <div className={`message ${isError ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
