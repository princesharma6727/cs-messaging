import React from 'react';
import { AlertCircle, Clock, CheckCircle, Filter, MessageSquare } from 'lucide-react';

function MessageList({ 
  messages, 
  selectedMessage, 
  onMessageSelect, 
  loading,
  filterUrgent,
  setFilterUrgent,
  filterStatus,
  setFilterStatus
}) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const truncateText = (text, maxLength = 80) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) {
    return (
      <div className="w-96 bg-white border-r border-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </h2>
        </div>
        
        <div className="space-y-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filterUrgent}
              onChange={(e) => setFilterUrgent(e.target.checked)}
              className="form-checkbox h-4 w-4 text-primary rounded"
            />
            <span className="text-sm text-gray-700">Show only urgent</span>
          </label>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="responded">Responded</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No messages found</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              onClick={() => onMessageSelect(message)}
              className={`p-4 border-b border-gray-200 cursor-pointer transition hover:bg-gray-50 ${
                selectedMessage?.id === message.id ? 'bg-indigo-50 border-l-4 border-l-primary' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-800">Customer {message.user_id}</span>
                  {message.is_urgent && (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  {message.status === 'pending' && <Clock className="w-4 h-4 text-yellow-500" />}
                  {message.status === 'responded' && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-2">
                {truncateText(message.message_body)}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {formatDate(message.timestamp)}
                </span>
                {message.is_urgent && (
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                    Urgent
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MessageList;

