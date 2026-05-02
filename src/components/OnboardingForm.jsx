import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useUserContext } from '../context/UserContext';

import { steps, educationOptions, interestOptions, budgetOptions } from '../constants/data';

const OnboardingForm = () => {
  const { setUserData } = useUserContext();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    education: '',
    marks: '',
    interests: [],
    preferredCareerType: '',
    budget: '',
    city: ''
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      setUserData(formData);
      navigate('/suggestions');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(curr => curr - 1);
    else navigate('/');
  };

  const isStepValid = () => {
    switch(currentStep) {
      case 0: return formData.education !== '';
      case 1: return formData.marks !== '' && !isNaN(formData.marks) && formData.marks >= 0 && formData.marks <= 100;
      case 2: return formData.interests.length > 0;
      case 3: return formData.budget !== '';
      default: return true;
    }
  };

  const toggleInterest = (interest) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  return (
    <div className="content-wrapper fade-in">
      {/* Progress Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
        <button onClick={handleBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
          <ChevronLeft size={24} />
        </button>
        <div style={{ flex: 1, margin: '0 20px', height: '6px', background: '#E2E8F0', borderRadius: '4px' }}>
          <div style={{ 
            height: '100%', 
            background: 'var(--primary)', 
            borderRadius: '4px',
            width: `${((currentStep + 1) / steps.length) * 100}%`,
            transition: 'width 0.3s ease'
          }} />
        </div>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>
          {currentStep + 1}/{steps.length}
        </span>
      </div>

      <h2 style={{ marginBottom: '8px' }}>{steps[currentStep].title}</h2>
      <p style={{ marginBottom: '24px' }}>Please provide accurate details so AI can guide you better.</p>

      <div style={{ flex: 1 }}>
        {currentStep === 0 && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="input-group">
              <label>Your Name (Optional)</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Ali Khan"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>Select Education Level</label>
            {educationOptions.map(opt => (
              <div 
                key={opt}
                className={`selectable-card ${formData.education === opt ? 'selected' : ''}`}
                onClick={() => setFormData({...formData, education: opt})}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid', borderColor: formData.education === opt ? 'var(--primary)' : '#CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {formData.education === opt && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }} />}
                </div>
                <span>{opt}</span>
              </div>
            ))}
          </div>
        )}

        {currentStep === 1 && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="input-group">
              <label>Percentage / Marks (%)</label>
              <input 
                type="number" 
                className="input-field" 
                placeholder="e.g. 75"
                value={formData.marks}
                onChange={e => setFormData({...formData, marks: e.target.value})}
                style={{ fontSize: '24px', padding: '16px', textAlign: 'center' }}
              />
            </div>
            <div className="glass-panel" style={{ padding: '16px' }}>
              <p style={{ fontSize: '13px' }}>💡 Your marks will help us determine realistic career options and university admissions. If your marks are low, don't worry, our AI will suggest great alternatives!</p>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>Select your interests (Multiple allowed)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {interestOptions.map(opt => (
                <div 
                  key={opt}
                  className={`selectable-card ${formData.interests.includes(opt) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(opt)}
                  style={{ justifyContent: 'center', textAlign: 'center', padding: '12px 8px' }}
                >
                  <span style={{ fontSize: '14px' }}>{opt}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500, marginBottom: '8px', display: 'block' }}>University Budget Level</label>
            {budgetOptions.map(opt => (
              <div 
                key={opt}
                className={`selectable-card ${formData.budget === opt ? 'selected' : ''}`}
                onClick={() => setFormData({...formData, budget: opt})}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid', borderColor: formData.budget === opt ? 'var(--primary)' : '#CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {formData.budget === opt && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }} />}
                </div>
                <div>
                  <div style={{ fontWeight: 500 }}>{opt} Budget</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {opt === 'Low' && 'Government unis, scholarships (< 50k/sem)'}
                    {opt === 'Medium' && 'Standard private/semi-gov (50k - 1.5L/sem)'}
                    {opt === 'High' && 'Top private universities (> 1.5L/sem)'}
                  </div>
                </div>
              </div>
            ))}
            
            <div className="input-group" style={{ marginTop: '16px' }}>
              <label>City (Optional)</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. Lahore, Karachi"
                value={formData.city}
                onChange={e => setFormData({...formData, city: e.target.value})}
              />
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '24px' }}>
        {!isStepValid() && (
          <span className="fade-in" style={{ fontSize: '13px', color: '#EF4444', textAlign: 'center' }}>
            {currentStep === 0 && "Please select your education level."}
            {currentStep === 1 && "Please enter valid marks between 0 and 100."}
            {currentStep === 2 && "Please select at least one interest."}
            {currentStep === 3 && "Please select a budget level."}
          </span>
        )}
        <button 
          className="btn btn-primary" 
          onClick={handleNext} 
          disabled={!isStepValid()}
          style={{ opacity: isStepValid() ? 1 : 0.5 }}
        >
          {currentStep === steps.length - 1 ? 'Generate Career Paths' : 'Next'} 
          <ChevronRight size={20} style={{ marginLeft: '8px' }} />
        </button>
      </div>
    </div>
  );
};

export default OnboardingForm;
