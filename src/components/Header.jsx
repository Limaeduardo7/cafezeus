import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Home, Users, BookOpen, UserPlus, Mail, Camera } from 'lucide-react';
import { gsap } from 'gsap';
import { FlagIcon } from './FlagIcons';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentLanguage, changeLanguage } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    // Animate header on mount
    gsap.fromTo('.header-glassmorphism', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Handle scroll to change header background
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { nameKey: 'home', path: '/', icon: Home },
    { nameKey: 'aboutUs', path: '/quem-somos', icon: Users },
    { nameKey: 'ourStory', path: '/nossa-historia', icon: BookOpen },
    { nameKey: 'affiliate', path: '/seja-afiliado', icon: UserPlus },
    { nameKey: 'contact', path: '/contato', icon: Mail },
    { nameKey: 'gallery', path: '/galeria', icon: Camera },
  ];

  const languages = [
    { code: 'PT', name: 'Português', flag: 'BR' },
    { code: 'EN', name: 'English', flag: 'US' },
    { code: 'ZH', name: '中文', flag: 'CN' },
    { code: 'AR', name: 'العربية', flag: 'SA' },
  ];

  const handleLanguageChange = (language) => {
    changeLanguage(language.code);
    setIsLanguageOpen(false);
  };

  return (
    <>
    <header className={`header-glassmorphism fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      
      <div className="relative container mx-auto px-4 py-10 overflow-visible">
        <div className="flex items-center justify-between">
          {/* Menu Hambúrguer - Esquerda */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-[#C71C27] transition-colors duration-300 z-10`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo - Centro */}
          <Link to="/" className="flex items-center absolute left-1/2 transform -translate-x-1/2 z-10">
            <img src="/Untitled design (35).png" alt="Café Zeus" className="h-24 w-auto" />
          </Link>

          {/* Seletor de Idiomas - Direita */}
          <div className="relative z-10">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className={`flex items-center space-x-2 ${isScrolled ? 'text-gray-800' : 'text-white'} hover:text-[#C71C27] transition-colors duration-300`}
            >
              <Globe size={20} />
              <span className="text-sm font-medium">{currentLanguage}</span>
            </button>

            {/* Dropdown de Idiomas */}
            {isLanguageOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 border border-[#C71C27]/30 rounded-lg shadow-xl overflow-hidden z-[60]"
                   style={{
                     backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                     backgroundSize: '200%',
                     backgroundPosition: 'center'
                   }}>
                {/* Blur overlay com filtro vermelho mais sólido */}
                <div className="absolute inset-0 backdrop-blur-[2px] bg-[#C71C27]/70 z-0"></div>
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageChange(language)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-black/30 transition-colors duration-200 relative z-10 ${
                      currentLanguage === language.code ? 'bg-black/40 text-zeus-gold' : 'text-white'
                    }`}
                  >
                    <FlagIcon country={language.flag} className="w-6 h-4 rounded-sm" />
                    <div>
                      <div className="font-medium drop-shadow-lg">{language.name}</div>
                      <div className="text-xs text-gray-200">{language.code}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Menu de Navegação */}
        {isMenuOpen && (
          <nav className="mt-4 pb-4">
            <div className="rounded-lg p-4 space-y-3 border border-[#C71C27]/30 shadow-xl overflow-hidden relative"
                 style={{
                   backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                   backgroundSize: '200%',
                   backgroundPosition: 'center'
                 }}>
              {/* Blur overlay */}
              <div className="absolute inset-0 backdrop-blur-[2px] bg-black/20 z-0"></div>
              
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 text-white hover:text-zeus-gold transition-colors duration-300 font-medium py-3 px-3 rounded-md hover:bg-black/20 relative z-10 ${
                      location.pathname === item.path ? 'text-zeus-gold bg-black/30' : ''
                    }`}
                  >
                    <IconComponent className="text-zeus-gold" size={20} />
                    <span className="drop-shadow-lg">{getTranslation(item.nameKey, currentLanguage)}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      {/* Overlay para fechar menus ao clicar fora */}
      {(isMenuOpen || isLanguageOpen) && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => {
            setIsMenuOpen(false);
            setIsLanguageOpen(false);
          }}
        />
      )}
    </header>

    </>
  );
};

export default Header;