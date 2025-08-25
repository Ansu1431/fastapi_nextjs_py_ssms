'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LandingPage() {
  const [apiStatus, setApiStatus] = useState('checking');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  useEffect(() => {
    // Check API status
    fetch(`${API_URL}/`)
      .then(res => res.json())
      .then(() => setApiStatus('connected'))
      .catch(() => setApiStatus('disconnected'));

    // Check authentication status
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, [API_URL]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center items-center text-center">
      <div className="max-w-4xl px-6">
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            apiStatus === 'connected' ? 'bg-green-100 text-green-800' :
            apiStatus === 'disconnected' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            API: {apiStatus === 'connected' ? 'Connected' : apiStatus === 'disconnected' ? 'Disconnected' : 'Checking...'}
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Home page
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Secure authentication system
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {isAuthenticated ? (
            <Link href="/dashboard" className="inline-block px-8 py-4 text-lg font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition-colors">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="inline-block px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
                Login
              </Link>
              <Link href="/register" className="inline-block px-8 py-4 text-lg font-semibold text-blue-600 bg-white border-2 border-blue-600 rounded-lg shadow-md hover:bg-blue-50 transition-colors">
                Register
              </Link>
            </>
          )}
        </div>
        
        <div className="mt-12 text-sm text-gray-500">
          <p>Backend: FastAPI (Port 8000) | Frontend: Next.js (Port 3000)</p>
        </div>
      </div>
    </div>
  );
}
