import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CustomerMessageForm from './components/CustomerMessageForm';

function App() {
  const [agent, setAgent] = useState(null);
  const [showCustomerForm, setShowCustomerForm] = useState(false);

  useEffect(() => {
    const savedAgent = localStorage.getItem('agent');
    if (savedAgent) {
      setAgent(JSON.parse(savedAgent));
    }
  }, []);

  const handleLogin = (agentData) => {
    setAgent(agentData);
    localStorage.setItem('agent', JSON.stringify(agentData));
  };

  const handleLogout = () => {
    setAgent(null);
    localStorage.removeItem('agent');
  };

  if (showCustomerForm) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">Branch Customer Portal</h1>
            <button
              onClick={() => setShowCustomerForm(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Back to Agent Portal
            </button>
          </div>
        </div>
        <CustomerMessageForm />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setShowCustomerForm(true)}
            className="px-4 py-2 bg-white text-primary rounded-lg hover:bg-gray-100 font-semibold shadow-lg"
          >
            Customer Portal →
          </button>
        </div>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Dashboard agent={agent} onLogout={handleLogout} />
    </div>
  );
}

export default App;


