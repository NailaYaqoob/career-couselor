import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Compass, GraduationCap } from 'lucide-react';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="content-wrapper fade-in" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ marginBottom: '32px' }}>
        <div className="welcome-logo">
          <Compass size={40} color="white" />
        </div>
        
        <h1 style={{ marginBottom: '12px' }}>
          CareerPath AI <br/> <span style={{ color: 'var(--primary)' }}>Pakistan</span>
        </h1>
        
        <p style={{ fontSize: '16px', marginBottom: '32px', padding: '0 20px' }}>
          Your intelligent guide to finding the perfect career based on your marks, budget, and passion.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left', marginBottom: '40px' }}>
          <FeatureRow icon={<Sparkles size={20} color="var(--primary)" />} text="Personalized Career Matches" />
          <FeatureRow icon={<GraduationCap size={20} color="var(--primary)" />} text="Detailed Roadmaps & Universities" />
          <FeatureRow icon={<Compass size={20} color="var(--primary)" />} text="Realistic Alternatives for Low Marks" />
        </div>
      </div>

      <button className="btn btn-primary" onClick={() => navigate('/onboarding')}>
        Start Your Journey
      </button>
    </div>
  );
};

const FeatureRow = ({ icon, text }) => (
  <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px' }}>
    <div style={{ background: 'var(--primary-light)', padding: '8px', borderRadius: '8px', display: 'flex' }}>
      {icon}
    </div>
    <span style={{ fontWeight: 500, fontSize: '15px' }}>{text}</span>
  </div>
);

export default WelcomeScreen;
