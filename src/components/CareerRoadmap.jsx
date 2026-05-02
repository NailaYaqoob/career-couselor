import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCareerDetails } from '../services/aiService';
import { ChevronLeft, BookOpen, Building2, Banknote, GraduationCap, Briefcase, Medal, Download } from 'lucide-react';

const CareerRoadmap = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [career, setCareer] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getCareerDetails(id);
      setCareer(data);
    };
    fetchDetails();
  }, [id]);

  if (!career) return <div className="content-wrapper">Loading...</div>;

  return (
    <div className="content-wrapper fade-in" style={{ padding: 0 }}>
      {/* Header Image Area */}
      <div style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
        padding: '32px 24px',
        color: 'white',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px',
        position: 'relative'
      }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer', marginBottom: '16px' }}
        >
          <ChevronLeft size={24} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{ background: 'white', color: 'var(--primary)', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
            {career.category}
          </div>
        </div>
        <h1 style={{ color: 'white', marginBottom: '8px', fontSize: '28px' }}>{career.title}</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>{career.shortDesc}</p>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <h2 style={{ fontSize: '20px', marginBottom: '-8px' }}>Your Roadmap</h2>
        
        <RoadmapCard 
          icon={<GraduationCap />} 
          title="Degree / Path" 
          content={career.roadmap.degree} 
        />
        
        <RoadmapCard 
          icon={<BookOpen />} 
          title="Entry Test & Duration" 
          content={`${career.roadmap.entryTest} • ${career.roadmap.duration}`} 
        />
        
        <RoadmapCard 
          icon={<Medal />} 
          title="Skills Required" 
          content={career.roadmap.skills.join(', ')} 
        />
        
        <RoadmapCard 
          icon={<Building2 />} 
          title="Top Universities (Pakistan)" 
          content={career.roadmap.universities.join(', ')} 
        />
        
        <RoadmapCard 
          icon={<Banknote />} 
          title="Estimated Cost" 
          content={career.roadmap.costRange} 
        />
        
        <RoadmapCard 
          icon={<Briefcase />} 
          title="Future Opportunities" 
          content={career.roadmap.opportunities} 
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => alert('Roadmap saved to your device! (Placeholder)')}>
            <Download size={20} style={{ marginRight: '8px' }} /> Save
          </button>
          <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => navigate('/chat')}>
            Ask AI about this field
          </button>
        </div>
      </div>
    </div>
  );
};

const RoadmapCard = ({ icon, title, content }) => (
  <div className="glass-panel" style={{ display: 'flex', gap: '16px', padding: '16px' }}>
    <div style={{ background: 'var(--primary-light)', color: 'var(--primary)', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      {icon}
    </div>
    <div>
      <h3 style={{ fontSize: '15px', marginBottom: '4px', color: 'var(--text-main)' }}>{title}</h3>
      <p style={{ fontSize: '14px', margin: 0 }}>{content}</p>
    </div>
  </div>
);

export default CareerRoadmap;
