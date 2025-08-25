'use client';

import Link from 'next/link';

export default function BillingSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow rounded-lg p-8 text-center">
        <h1 className="text-2xl font-bold mb-4 text-green-700">Payment successful</h1>
        <p className="text-gray-600 mb-6">Your payment was completed. Thank you!</p>
        <Link href="/dashboard" className="text-blue-600 hover:underline">Go to dashboard</Link>
      </div>
    </div>
  );
}


