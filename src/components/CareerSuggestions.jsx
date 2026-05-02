import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCareerSuggestions } from '../services/aiService';
import { Loader2, ArrowRight, Lightbulb, AlertTriangle } from 'lucide-react';
import { useUserContext } from '../context/UserContext';

const CareerSuggestions = () => {
  const { userData } = useUserContext();
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userData) {
      navigate('/onboarding');
      return;
    }

    const fetchSuggestions = async () => {
      const data = await generateCareerSuggestions(userData);
      setSuggestions(data);
      setLoading(false);
    };

    fetchSuggestions();
  }, [userData, navigate]);

  if (loading) {
    return (
      <div className="content-wrapper" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Loader2 size={40} color="var(--primary)" className="spin" style={{ animation: 'spin 1s linear infinite' }} />
        <h3 style={{ marginTop: '16px' }}>AI is analyzing your profile...</h3>
        <p style={{ textAlign: 'center', marginTop: '8px' }}>Scanning Pakistani universities and market trends.</p>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="content-wrapper fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h2>Your AI Career Matches</h2>
        <p>Based on your {userData.marks}% marks and budget.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {suggestions.map((career) => (
          <div 
            key={career.id} 
            className="glass-panel"
            style={{ 
              padding: '20px', 
              position: 'relative',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onClick={() => navigate(`/career/${career.id}`)}
          >
            {career.isAlternative && (
              <div style={{ 
                position: 'absolute', top: '-12px', right: '16px', 
                background: 'var(--accent)', color: 'white', 
                padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold',
                display: 'flex', alignItems: 'center', gap: '4px'
              }}>
                <Lightbulb size={12} /> Smart Alternative
              </div>
            )}
            
            <h3 style={{ color: 'var(--primary)', marginBottom: '4px' }}>{career.title}</h3>
            <span style={{ fontSize: '12px', background: '#E2E8F0', padding: '2px 8px', borderRadius: '4px' }}>
              {career.category}
            </span>

            <p style={{ marginTop: '12px', color: 'var(--text-main)', fontSize: '14px' }}>
              {career.shortDesc}
            </p>

            {career.isAlternative ? (
              <div style={{ marginTop: '12px', padding: '8px', background: 'rgba(245, 166, 35, 0.1)', borderRadius: '8px', borderLeft: '3px solid var(--accent)' }}>
                <p style={{ fontSize: '12px', color: '#B47B1A', margin: 0 }}>
                  <strong>Why this?</strong> {career.alternativeReason}
                </p>
              </div>
            ) : (
              <div style={{ marginTop: '12px', padding: '8px', background: 'var(--primary-light)', borderRadius: '8px', borderLeft: '3px solid var(--primary)' }}>
                <p style={{ fontSize: '12px', color: 'var(--primary)', margin: 0 }}>
                  <strong>Why it suits you:</strong> {career.whyItSuits}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>
                View Roadmap <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {suggestions.some(s => s.isAlternative) && (
        <div style={{ marginTop: '24px', padding: '16px', background: '#FEE2E2', borderRadius: '12px', display: 'flex', gap: '12px' }}>
          <AlertTriangle color="#EF4444" size={24} style={{ flexShrink: 0 }} />
          <p style={{ fontSize: '13px', color: '#991B1B', margin: 0 }}>
            We suggested some alternatives because your marks might not meet the highly competitive merit of your primary interests. These alternatives offer great scope and success!
          </p>
        </div>
      )}
    </div>
  );
};

export default CareerSuggestions;
