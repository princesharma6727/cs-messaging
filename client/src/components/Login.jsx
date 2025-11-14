import React, { useState } from 'react';
import { User } from 'lucide-react';

function Login({ onLogin }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin({
        id: Date.now().toString(),
        name: name.trim(),
        loginTime: new Date().toISOString()
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div className="flex justify-center mb-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-full">
          <User className="w-12 h-12 text-white" />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Agent Portal</h2>
      <p className="text-center text-gray-600 mb-8">Enter your name to start helping customers</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Agent Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
            placeholder="Enter your name"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition duration-200 shadow-lg"
        >
          Start Session
        </button>
      </form>
      <p className="text-xs text-gray-500 text-center mt-6">
        No authentication required for this demo
      </p>
    </div>
  );
}

export default Login;


