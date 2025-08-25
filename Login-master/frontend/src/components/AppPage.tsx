'use client';

interface User {
  id: number;
  email: string;
  createdAt: string;
  updatedAt: string;
}

interface AppPageProps {
  user: User;
  onLogout: () => void;
}

export default function AppPage({ user, onLogout }: AppPageProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-800">My Application</h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">Welcome, {user.email}!</span>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile</h3>
              <p className="text-gray-600">Email: {user.email}</p>
              <p className="text-gray-600">ID: {user.id}</p>
              <p className="text-gray-600">Created: {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Dashboard</h3>
              <p className="text-gray-600">
                Welcome to your secure dashboard. You are successfully authenticated!
              </p>
            </div>
            
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Features</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• JWT Authentication</li>
                <li>• Secure API</li>
                <li>• User Management</li>
                <li>• Modern UI</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
