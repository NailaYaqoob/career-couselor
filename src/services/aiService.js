// simulated AI Engine for CareerPath AI Pakistan

const CAREER_DATABASE = [
  {
    id: 'mbbs',
    title: 'Doctor (MBBS)',
    category: 'Medical',
    minMarks: 85,
    budget: ['Medium', 'High'],
    shortDesc: 'A highly respected profession saving lives and treating patients.',
    whyItSuits: 'Your high marks and interest in biology make this a perfect fit.',
    roadmap: {
      degree: 'MBBS (Bachelor of Medicine, Bachelor of Surgery)',
      entryTest: 'MDCAT (Mandatory)',
      duration: '5 Years + 1 Year House Job',
      skills: ['Empathy', 'Resilience', 'Critical Thinking'],
      universities: ['King Edward Medical University', 'Aga Khan University', 'Dow University of Health Sciences'],
      costRange: 'PKR 1.5 Lakh - 20 Lakh / year (Public vs Private)',
      opportunities: 'High demand in Pakistan and abroad (PLAB/USMLE).'
    }
  },
  {
    id: 'dpt',
    title: 'Physiotherapist (DPT)',
    category: 'Medical',
    minMarks: 60,
    budget: ['Low', 'Medium', 'High'],
    shortDesc: 'Help patients recover from physical injuries and improve mobility.',
    whyItSuits: 'A great alternative to MBBS with a growing demand in sports and rehab.',
    roadmap: {
      degree: 'Doctor of Physical Therapy (DPT)',
      entryTest: 'University specific tests / MDCAT (sometimes)',
      duration: '5 Years',
      skills: ['Physical Stamina', 'Communication', 'Anatomy Knowledge'],
      universities: ['KEMU', 'UOL', 'Riphah International University'],
      costRange: 'PKR 1 Lakh - 4 Lakh / year',
      opportunities: 'Private clinics, sports teams, hospitals, and freelancing.'
    }
  },
  {
    id: 'se',
    title: 'Software Engineer',
    category: 'IT',
    minMarks: 60,
    budget: ['Low', 'Medium', 'High'],
    shortDesc: 'Design and build software applications and systems.',
    whyItSuits: 'Your interest in tech and problem solving aligns with this booming field.',
    roadmap: {
      degree: 'BS Software Engineering / Computer Science',
      entryTest: 'ECAT, FAST NuTest, NUST NET',
      duration: '4 Years',
      skills: ['Programming (Python, JS)', 'Logic', 'Problem Solving'],
      universities: ['FAST NUCES', 'NUST', 'PUIT', 'COMSATS'],
      costRange: 'PKR 80,000 - 3 Lakh / semester',
      opportunities: 'Top field for freelancing, remote jobs, and software houses in Pakistan.'
    }
  },
  {
    id: 'bba',
    title: 'Business Manager (BBA)',
    category: 'Business',
    minMarks: 50,
    budget: ['Medium', 'High'],
    shortDesc: 'Learn to manage, market, and grow businesses.',
    whyItSuits: 'Perfect for someone interested in leadership, startups, or corporate management.',
    roadmap: {
      degree: 'Bachelor of Business Administration (BBA)',
      entryTest: 'University specific (e.g. IBA test, NTS)',
      duration: '4 Years',
      skills: ['Leadership', 'Communication', 'Analytical Thinking'],
      universities: ['IBA Karachi', 'LUMS', 'NUST NBS', 'Hailey College'],
      costRange: 'PKR 1 Lakh - 5 Lakh / semester',
      opportunities: 'Corporate sector, entrepreneurship, banking, HR.'
    }
  },
  {
    id: 'graphic_design',
    title: 'Graphic Designer / UI/UX',
    category: 'Arts / Creative',
    minMarks: 40,
    budget: ['Low', 'Medium'],
    shortDesc: 'Create visual content for brands, apps, and marketing.',
    whyItSuits: 'Your creative flair and low budget requirement make this an excellent freelancing career.',
    roadmap: {
      degree: 'BS Media Studies / Fine Arts OR Short Courses / Diplomas',
      entryTest: 'NCA Aptitude Test (for degree)',
      duration: '6 months (Diploma) to 4 Years (Degree)',
      skills: ['Adobe Creative Suite', 'Figma', 'Creativity', 'Typography'],
      universities: ['NCA', 'Indus Valley', 'PIFD', 'Online (Coursera, eRozgaar)'],
      costRange: 'PKR 10,000 (Courses) - 2 Lakh (Degree) / semester',
      opportunities: 'Massive freelancing potential (Fiverr/Upwork), Ad agencies.'
    }
  },
  {
    id: 'ca',
    title: 'Chartered Accountant (CA)',
    category: 'Commerce',
    minMarks: 70,
    budget: ['Low', 'Medium'],
    shortDesc: 'A prestigious financial accounting and auditing qualification.',
    whyItSuits: 'If you have strong analytical skills and can handle intense study, this pays extremely well.',
    roadmap: {
      degree: 'CA (ICAP)',
      entryTest: 'PRC (Assessment of Fundamental Competencies)',
      duration: '5-6 Years',
      skills: ['Numbers', 'Law', 'Auditing', 'Patience'],
      universities: ['PAC', 'SKANS', 'Rise (Institutes, not standard unis)'],
      costRange: 'PKR 50,000 - 1 Lakh / year (Very affordable but tough)',
      opportunities: 'CFOs, Audit firms (Big 4), highly respected in Pak.'
    }
  }
];

export const generateCareerSuggestions = async (userData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const { marks, interests, budget, education } = userData;
  const numMarks = parseFloat(marks);

  let suggestions = [];
  
  // Filter by budget and interests loosely
  let filtered = CAREER_DATABASE.filter(c => 
    (interests.includes(c.category) || interests.length === 0)
  );

  // If no exact interest match, show some general good ones
  if (filtered.length === 0) {
    filtered = CAREER_DATABASE;
  }

  // Handle Marks Constraints and Alternative Suggestions
  for (let career of filtered) {
    if (numMarks >= career.minMarks) {
      suggestions.push({
        ...career,
        isAlternative: false
      });
    } else {
      // If marks are low for their desired field (e.g. MBBS), suggest an alternative
      if (career.id === 'mbbs') {
        const dpt = CAREER_DATABASE.find(c => c.id === 'dpt');
        suggestions.push({
          ...dpt,
          isAlternative: true,
          alternativeReason: `Since your marks (${numMarks}%) are slightly below the competitive MBBS threshold, ${dpt.title} is an excellent realistic alternative.`
        });
      } else if (career.id === 'ca') {
         const bba = CAREER_DATABASE.find(c => c.id === 'bba');
         suggestions.push({
          ...bba,
          isAlternative: true,
          alternativeReason: `CA requires high academic rigor. With ${numMarks}%, BBA is a more achievable and still lucrative business path.`
        });
      }
    }
  }

  // Remove duplicates and limit to top 4
  const uniqueSuggestions = Array.from(new Set(suggestions.map(a => a.id)))
    .map(id => suggestions.find(a => a.id === id))
    .slice(0, 4);

  // If still empty (very low marks, no specific interests), suggest graphic design/skills
  if (uniqueSuggestions.length === 0) {
    const gd = CAREER_DATABASE.find(c => c.id === 'graphic_design');
    uniqueSuggestions.push({
      ...gd,
      isAlternative: true,
      alternativeReason: `With ${numMarks}%, traditional academic degrees might be tough, but skill-based careers like Graphic Design offer great freelancing income regardless of marks.`
    });
  }

  return uniqueSuggestions;
};

export const getCareerDetails = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return CAREER_DATABASE.find(c => c.id === id);
};

export const getChatResponse = async (message, userData) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, userData }),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error('Error fetching chat response:', error);
    return "I'm sorry, I'm having trouble connecting to the server right now. Please try again later.";
  }
};
