'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  const PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || '';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const startCheckout = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      const response = await axios.post(
        `${API_URL}/stripe/create-checkout-session`,
        { price_id: PRICE_ID, quantity: 1, mode: 'payment' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const url = response.data?.data?.url;
      if (url) {
        window.location.href = url;
      } else {
        setMessage('Failed to create checkout session.');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Checkout failed.';
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow rounded-lg p-8">
        <h1 className="text-2xl font-bold mb-4">Billing</h1>
        <p className="text-gray-600 mb-6">Start your payment with Stripe.</p>
        <button
          onClick={startCheckout}
          disabled={loading || !PRICE_ID}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Redirecting…' : 'Proceed to Checkout'}
        </button>
        {message && <p className="mt-4 text-red-600 text-center">{message}</p>}
        {!PRICE_ID && (
          <p className="mt-2 text-yellow-700 text-sm">Missing NEXT_PUBLIC_STRIPE_PRICE_ID.</p>
        )}
      </div>
    </div>
  );
}


