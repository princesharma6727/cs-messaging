import React from 'react';
import { MessageSquare, AlertCircle, Clock, CheckCircle } from 'lucide-react';

function StatsBar({ stats }) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="grid grid-cols-4 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
          <MessageSquare className="w-8 h-8 text-blue-600" />
          <div>
            <p className="text-sm text-gray-600">Total Messages</p>
            <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
          <AlertCircle className="w-8 h-8 text-red-600" />
          <div>
            <p className="text-sm text-gray-600">Urgent</p>
            <p className="text-2xl font-bold text-red-600">{stats.urgent}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
          <Clock className="w-8 h-8 text-yellow-600" />
          <div>
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
          <CheckCircle className="w-8 h-8 text-green-600" />
          <div>
            <p className="text-sm text-gray-600">Responded</p>
            <p className="text-2xl font-bold text-green-600">{stats.responded}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsBar;


