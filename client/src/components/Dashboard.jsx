import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import MessageList from './MessageList';
import MessageDetail from './MessageDetail';
import Header from './Header';
import StatsBar from './StatsBar';

const socket = io('http://localhost:5000');

function Dashboard({ agent, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUrgent, setFilterUrgent] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    urgent: 0,
    pending: 0,
    responded: 0
  });

  useEffect(() => {
    fetchMessages();

    // Socket.io event listeners
    socket.on('newMessage', (message) => {
      setMessages(prev => [message, ...prev]);
      showNotification('New Message', `New message from Customer ${message.user_id}`);
    });

    socket.on('messageUpdated', (updatedMessage) => {
      setMessages(prev => 
        prev.map(msg => msg.id === updatedMessage.id ? updatedMessage : msg)
      );
      if (selectedMessage?.id === updatedMessage.id) {
        setSelectedMessage(updatedMessage);
      }
    });

    return () => {
      socket.off('newMessage');
      socket.off('messageUpdated');
    };
  }, []);

  useEffect(() => {
    filterMessages();
  }, [messages, searchQuery, filterUrgent, filterStatus]);

  useEffect(() => {
    calculateStats();
  }, [messages]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/messages');
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMessages = () => {
    let filtered = [...messages];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(msg => 
        msg.message_body.toLowerCase().includes(query) ||
        msg.user_id.toString().includes(query)
      );
    }

    if (filterUrgent) {
      filtered = filtered.filter(msg => msg.is_urgent);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(msg => msg.status === filterStatus);
    }

    setFilteredMessages(filtered);
  };

  const calculateStats = () => {
    const total = messages.length;
    const urgent = messages.filter(m => m.is_urgent).length;
    const pending = messages.filter(m => m.status === 'pending').length;
    const responded = messages.filter(m => m.status === 'responded').length;
    
    setStats({ total, urgent, pending, responded });
  };

  const showNotification = (title, body) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  };

  const handleMessageSelect = (message) => {
    setSelectedMessage(message);
  };

  const handleMessageUpdate = (updatedMessage) => {
    setMessages(prev => 
      prev.map(msg => msg.id === updatedMessage.id ? updatedMessage : msg)
    );
    setSelectedMessage(updatedMessage);
  };

  return (
    <div className="h-screen flex flex-col">
      <Header 
        agent={agent} 
        onLogout={onLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <StatsBar stats={stats} />

      <div className="flex-1 flex overflow-hidden">
        <MessageList
          messages={filteredMessages}
          selectedMessage={selectedMessage}
          onMessageSelect={handleMessageSelect}
          loading={loading}
          filterUrgent={filterUrgent}
          setFilterUrgent={setFilterUrgent}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />
        
        <MessageDetail
          message={selectedMessage}
          agent={agent}
          onMessageUpdate={handleMessageUpdate}
        />
      </div>
    </div>
  );
}

export default Dashboard;


