import React, { useState, useEffect } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import EngagementStrategies from './components/EngagementStrategies';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

function App() {
  const [activeTab, setActiveTab] = useState('engage');
  const [chatMessages, setChatMessages] = useState([]);
  const [strategies, setStrategies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [projectTopic, setProjectTopic] = useState('');

  useEffect(() => {
    // Initialize with welcome message
    setChatMessages([
      {
        id: 1,
        type: 'system',
        text: "Hi! It's Sweet, your AI buyer connection-finder."
      }
    ]);
    console.log('App component mounted');
  }, []); // Empty dependency array is correct here - we only want this to run once on mount

  const handleSendMessage = async (message) => {
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: message
    };

    setChatMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const apiUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';
      console.log('Calling API:', `${apiUrl}/api/chat`);
      
      // Call backend API to process the message
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, projectTopic })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response:', data);
      
      if (data.strategies) {
        setStrategies(data.strategies);
        setProjectTopic(data.projectTopic || projectTopic);
      }

      const systemMessage = {
        id: Date.now() + 1,
        type: 'system',
        text: data.response || "I've analyzed the conversations and found relevant engagement strategies."
      };

      setChatMessages(prev => [...prev, systemMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'system',
        text: `I'm sorry, I encountered an error: ${error.message}. Please make sure the backend server is running on port 8000.`
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  console.log('TEST: App render function called');
  console.log('TEST: chatMessages count:', chatMessages.length);
  console.log('TEST: strategies count:', strategies.length);

  return (
    <div className="app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff' }}>
      <Header projectTopic={projectTopic} />
      <div className="app-container" style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
        <Sidebar />
        <div className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
          <div className="content-wrapper" style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>
            <div className="chat-section" style={{ width: '40%', borderRight: '1px solid #e5e5e5', display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
              <ChatInterface 
                messages={chatMessages} 
                onSendMessage={handleSendMessage}
                loading={loading}
              />
            </div>
            <div className="strategies-section" style={{ flex: 1, overflowY: 'auto', backgroundColor: '#ffffff', minHeight: 0 }}>
              <EngagementStrategies 
                strategies={strategies}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

