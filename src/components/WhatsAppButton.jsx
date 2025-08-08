import React, { useState, createContext, useContext } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { FlagIcon } from './FlagIcons';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';

// Context para controlar o popup do WhatsApp globalmente
const WhatsAppContext = createContext();

export const useWhatsApp = () => {
  const context = useContext(WhatsAppContext);
  if (!context) {
    throw new Error('useWhatsApp must be used within a WhatsAppProvider');
  }
  return context;
};

export const WhatsAppProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openWhatsApp = () => setIsOpen(true);
  const closeWhatsApp = () => setIsOpen(false);

  return (
    <WhatsAppContext.Provider value={{ isOpen, openWhatsApp, closeWhatsApp }}>
      {children}
    </WhatsAppContext.Provider>
  );
};

const WhatsAppButton = () => {
  const { isOpen, openWhatsApp, closeWhatsApp } = useWhatsApp();
  const { currentLanguage } = useLanguage();
  
  const contacts = [
    {
      labelKey: 'brazil',
      phoneNumber: '+5511932609988',
      flag: 'BR',
      messageKey: 'brazilMessage'
    },
    {
      labelKey: 'dubai',
      phoneNumber: '+971501234567', // Substitua pelo número real de Dubai
      flag: 'AE',
      messageKey: 'dubaiMessage'
    }
  ];
  
  const handleContactClick = (contact) => {
    const message = getTranslation(contact.messageKey, currentLanguage);
    const url = `https://wa.me/${contact.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    closeWhatsApp();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20" 
          onClick={closeWhatsApp}
        />
      )}
      
      <div className="fixed bottom-6 right-6 z-50">
        {/* Contact Options */}
        {isOpen && (
          <div className="absolute bottom-20 right-0 rounded-xl shadow-2xl border border-[#C71C27]/30 p-5 w-80 overflow-hidden transform transition-all duration-300 ease-out animate-in slide-in-from-bottom-2 fade-in-0"
               style={{
                 backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                 backgroundSize: '200%',
                 backgroundPosition: 'center'
               }}>
            {/* Blur overlay com filtro vermelho */}
            <div className="absolute inset-0 backdrop-blur-[2px] bg-[#C71C27]/70 z-0"></div>
            
            <div className="flex justify-between items-center mb-4 relative z-10">
              <h3 className="text-lg font-semibold text-white drop-shadow-lg">{getTranslation('chooseContact', currentLanguage)}</h3>
              <button 
                onClick={closeWhatsApp}
                className="text-white hover:text-zeus-gold transition-colors duration-200 relative z-10"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-3 relative z-10">
              {contacts.map((contact, index) => (
                <button
                  key={index}
                  onClick={() => handleContactClick(contact)}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg bg-black/20 hover:bg-black/30 hover:scale-102 transition-all duration-300 text-left backdrop-blur-sm border border-white/10 hover:border-zeus-gold/50 transform animate-in slide-in-from-right-4 fade-in-0`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'both'
                  }}
                >
                  <FlagIcon country={contact.flag} className="w-8 h-6 rounded-sm shadow-md" />
                  <div className="flex-1">
                    <div className="font-semibold text-white drop-shadow-lg">{getTranslation(contact.labelKey, currentLanguage)}</div>
                    <div className="text-sm text-gray-200">{contact.phoneNumber}</div>
                  </div>
                  <div className="w-10 h-10 bg-zeus-gold rounded-full flex items-center justify-center ml-auto transition-transform duration-200 hover:scale-110">
                    <MessageCircle size={18} className="text-black" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main WhatsApp Button */}
        <button
          onClick={() => isOpen ? closeWhatsApp() : openWhatsApp()}
          className="bg-gradient-to-r from-zeus-gold to-yellow-400 hover:from-yellow-400 hover:to-zeus-gold text-black p-4 rounded-full shadow-2xl hover:shadow-zeus-gold/50 transition-all duration-300 group"
          aria-label="Contato via WhatsApp"
        >
          <MessageCircle 
            size={28} 
            className="group-hover:animate-pulse" 
          />
          
          {/* Tooltip */}
          {!isOpen && (
            <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-black/80 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              {getTranslation('whatsappTooltip', currentLanguage)}
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80"></div>
            </div>
          )}
          
          {/* Pulse animation ring */}
          <div className="absolute inset-0 rounded-full bg-zeus-gold/30 animate-ping"></div>
        </button>
      </div>
    </>
  );
};

export default WhatsAppButton;