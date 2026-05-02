import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUserContext = () => {
  return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => {
    const savedData = localStorage.getItem('careerPath_userData');
    return savedData ? JSON.parse(savedData) : null;
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const savedMessages = localStorage.getItem('careerPath_chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [
      { id: 1, sender: 'ai', text: 'Assalam-o-Alaikum! I am your AI Career Counselor. You can ask me anything about degrees, universities, freelancing, or career scope in Pakistan.' }
    ];
  });

  useEffect(() => {
    if (userData) {
      localStorage.setItem('careerPath_userData', JSON.stringify(userData));
    } else {
      localStorage.removeItem('careerPath_userData');
    }
  }, [userData]);

  useEffect(() => {
    localStorage.setItem('careerPath_chatMessages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <UserContext.Provider value={{ userData, setUserData, chatMessages, setChatMessages }}>
      {children}
    </UserContext.Provider>
  );
};
