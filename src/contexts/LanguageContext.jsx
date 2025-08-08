import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('PT');

  const changeLanguage = (language) => {
    setCurrentLanguage(language);
    // Salvar no localStorage para persistir a seleção
    localStorage.setItem('cafeZeusLanguage', language);
  };

  // Carregar idioma salvo no localStorage na inicialização
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('cafeZeusLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const value = {
    currentLanguage,
    changeLanguage,
    isRTL: currentLanguage === 'AR' // Árabe é da direita para esquerda
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};