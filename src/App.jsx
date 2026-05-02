import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import WelcomeScreen from './components/WelcomeScreen';
import OnboardingForm from './components/OnboardingForm';
import CareerSuggestions from './components/CareerSuggestions';
import CareerRoadmap from './components/CareerRoadmap';
import AIChatCounselor from './components/AIChatCounselor';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/onboarding" element={<OnboardingForm />} />
            <Route path="/suggestions" element={<CareerSuggestions />} />
            <Route path="/career/:id" element={<CareerRoadmap />} />
            <Route path="/chat" element={<AIChatCounselor />} />
          </Routes>
          
          {/* Floating Chat Button */}
          <FloatingChatButton />
        </div>
      </Router>
    </UserProvider>
  );
}

function FloatingChatButton() {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate('/chat')}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        backgroundColor: 'var(--primary)',
        color: 'white',
        border: 'none',
        boxShadow: '0 4px 14px 0 rgba(74, 144, 226, 0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 1000
      }}
    >
      <MessageCircle size={24} />
    </button>
  );
}

export default App;
