'use client';

import Link from 'next/link';

export default function BillingCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow rounded-lg p-8 text-center">
        <h1 className="text-2xl font-bold mb-4 text-yellow-700">Payment canceled</h1>
        <p className="text-gray-600 mb-6">You canceled the payment. No charges were made.</p>
        <Link href="/billing" className="text-blue-600 hover:underline">Back to billing</Link>
      </div>
    </div>
  );
}


