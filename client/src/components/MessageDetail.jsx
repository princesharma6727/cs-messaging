import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Clock, AlertCircle, Send, MessageSquare, Zap } from 'lucide-react';
import CannedMessages from './CannedMessages';

function MessageDetail({ message, agent, onMessageUpdate }) {
  const [response, setResponse] = useState('');
  const [sending, setSending] = useState(false);
  const [customerInfo, setCustomerInfo] = useState(null);
  const [showCanned, setShowCanned] = useState(false);

  useEffect(() => {
    if (message) {
      fetchCustomerInfo(message.user_id);
    }
  }, [message]);

  const fetchCustomerInfo = async (userId) => {
    try {
      const res = await axios.get(`/api/customers/${userId}`);
      setCustomerInfo(res.data);
    } catch (error) {
      console.error('Error fetching customer info:', error);
    }
  };

  const handleSendResponse = async () => {
    if (!response.trim() || !message) return;

    setSending(true);
    try {
      const res = await axios.post(`/api/messages/${message.id}/respond`, {
        response: response.trim(),
        agent_name: agent.name
      });
      
      onMessageUpdate(res.data);
      setResponse('');
      setShowCanned(false);
    } catch (error) {
      console.error('Error sending response:', error);
      alert('Failed to send response');
    } finally {
      setSending(false);
    }
  };

  const handleCannedSelect = (cannedMessage) => {
    setResponse(cannedMessage);
    setShowCanned(false);
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const res = await axios.patch(`/api/messages/${message.id}/status`, {
        status: newStatus
      });
      onMessageUpdate(res.data);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  if (!message) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Select a message to view details</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-full">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-bold text-gray-800">Customer {message.user_id}</h2>
                {message.is_urgent && (
                  <span className="flex items-center space-x-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    <AlertCircle className="w-4 h-4" />
                    <span>Urgent</span>
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                <Clock className="w-4 h-4" />
                <span>{formatDate(message.timestamp)}</span>
              </div>
            </div>
          </div>

          <select
            value={message.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="responded">Responded</option>
          </select>
        </div>
      </div>

      {/* Customer Info & Message Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Customer Information */}
        {customerInfo && (
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <User className="w-5 h-5 mr-2 text-primary" />
              Customer Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Customer ID</p>
                <p className="font-medium text-gray-800">{customerInfo.user_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Messages</p>
                <p className="font-medium text-gray-800">{customerInfo.message_count}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">First Contact</p>
                <p className="font-medium text-gray-800">
                  {new Date(customerInfo.first_message).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Contact</p>
                <p className="font-medium text-gray-800">
                  {new Date(customerInfo.last_message).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Urgent Messages</p>
                <p className="font-medium text-red-600">{customerInfo.urgent_count}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Response Rate</p>
                <p className="font-medium text-green-600">
                  {customerInfo.response_rate}%
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Message Body */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-primary" />
            Customer Message
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {message.message_body}
            </p>
          </div>
          
          {message.urgency_keywords && message.urgency_keywords.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Detected Keywords:</p>
              <div className="flex flex-wrap gap-2">
                {message.urgency_keywords.split(',').map((keyword, idx) => (
                  <span
                    key={idx}
                    className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {keyword.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Previous Response */}
        {message.response && (
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-green-600">Previous Response</h3>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                {message.response}
              </p>
              {message.responded_by && (
                <p className="text-sm text-gray-600 mt-3">
                  — Responded by {message.responded_by} on {formatDate(message.responded_at)}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Response Section */}
      <div className="bg-white border-t border-gray-200 p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Your Response</h3>
          <button
            onClick={() => setShowCanned(!showCanned)}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition"
          >
            <Zap className="w-4 h-4" />
            <span>Canned Messages</span>
          </button>
        </div>

        {showCanned && (
          <div className="mb-4">
            <CannedMessages onSelect={handleCannedSelect} />
          </div>
        )}

        <div className="flex space-x-3">
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Type your response here..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
            rows="4"
          />
          <button
            onClick={handleSendResponse}
            disabled={!response.trim() || sending}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send className="w-5 h-5" />
            <span>{sending ? 'Sending...' : 'Send'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default MessageDetail;


