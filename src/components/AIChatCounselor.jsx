import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Send, Sparkles } from 'lucide-react';
import { getChatResponse } from '../services/aiService';
import { useUserContext } from '../context/UserContext';

const AIChatCounselor = () => {
  const navigate = useNavigate();
  const { userData, chatMessages: messages, setChatMessages: setMessages } = useUserContext();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMsg }]);
    
    setIsTyping(true);
    const response = await getChatResponse(userMsg, userData);
    
    setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: response }]);
    setIsTyping(false);
  };

  return (
    <div className="app-container" style={{ background: '#F8FAFC' }}>
      {/* Header */}
      <div style={{ 
        background: 'white', 
        padding: '20px 24px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ChevronLeft size={24} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <div>
            <h3 style={{ fontSize: '16px', margin: 0 }}>AI Counselor</h3>
            <span style={{ fontSize: '12px', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '6px', height: '6px', background: '#10B981', borderRadius: '50%' }} /> Online
            </span>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`fade-in chat-bubble ${msg.sender}`}
          >
            <p style={{ margin: 0, color: 'inherit', fontSize: '15px' }}>{msg.text}</p>
          </div>
        ))}
        {isTyping && (
          <div className="typing-indicator">
            <div className="typing-dot" />
            <div className="typing-dot" style={{ animationDelay: '0.2s' }} />
            <div className="typing-dot" style={{ animationDelay: '0.4s' }} />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ 
        position: 'absolute', 
        bottom: 0, left: 0, right: 0, 
        background: 'white', 
        padding: '16px 24px',
        boxShadow: '0 -4px 10px rgba(0,0,0,0.03)',
        display: 'flex',
        gap: '12px'
      }}>
        <textarea 
          className="input-field"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          style={{ flex: 1, borderRadius: '24px', padding: '12px 20px', resize: 'none', height: '48px', overflowY: 'hidden' }}
        />
        <button 
          onClick={handleSend}
          style={{ 
            width: '48px', height: '48px', 
            borderRadius: '50%', 
            background: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <Send size={20} style={{ marginLeft: '2px' }} />
        </button>
      </div>
    </div>
  );
};

export default AIChatCounselor;
