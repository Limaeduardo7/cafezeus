import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Eye, Heart, Users, Shield, Globe, Crown, Coffee, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from '../components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const NossaHistoria = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const t = (key) => getTranslation(key, currentLanguage);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo('.hero-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }
      );

      // Story cards animation
      gsap.fromTo('.story-card', 
        { y: 100, opacity: 0, scale: 0.8 },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          duration: 1.2, 
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.3,
          scrollTrigger: {
            trigger: '.story-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // MVV cards animation
      gsap.fromTo('.mvv-card', 
        { y: 100, opacity: 0, scale: 0.8 },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          duration: 1.2, 
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.3,
          scrollTrigger: {
            trigger: '.mvv-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // Values items animation
      gsap.fromTo('.value-item', 
        { x: -50, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.values-detail',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-screen">
      {/* Hero Section - Classical Greek Style */}
      <section className="relative py-32 bg-gradient-to-b from-black/90 to-zeus-brown/80 overflow-hidden">
        {/* Greek temple columns effect */}
        <div className="absolute inset-0">
          <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
          <div className="absolute left-20 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/20 to-transparent"></div>
          <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
          <div className="absolute right-20 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/20 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Classical ornamental header */}
            <div className="flex items-center justify-center mb-12">
              <div className="w-24 h-px bg-zeus-gold/60"></div>
              <div className="mx-8 flex items-center space-x-2">
                <div className="w-3 h-3 bg-zeus-gold/60 transform rotate-45"></div>
                <Crown className="text-zeus-gold" size={32} />
                <div className="w-3 h-3 bg-zeus-gold/60 transform rotate-45"></div>
              </div>
              <div className="w-24 h-px bg-zeus-gold/60"></div>
            </div>
            
            <h1 className="hero-title text-6xl md:text-8xl font-serif text-zeus-gold mb-8 tracking-wider leading-tight">
              {t('ourStory')}
            </h1>
            
            <h2 className="text-3xl md:text-4xl font-serif text-zeus-white/90 mb-12 tracking-wide">
              <span className="text-zeus-gold">{t('traditionExcellence')}</span>
            </h2>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-zeus-white/80 font-serif leading-relaxed italic">
                {t('historyTrajectory')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section - Classical Greek Style */}
      <section className="story-section relative py-32 bg-gradient-to-b from-zeus-brown to-black text-white overflow-hidden">
        {/* Classical overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Story Introduction */}
            <div className="text-center mb-20">
              <div className="flex items-center justify-center mb-12">
                <div className="w-32 h-px bg-zeus-gold/60"></div>
                <div className="mx-8 flex items-center space-x-3">
                  <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                  <Zap className="text-zeus-gold" size={36} />
                  <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                </div>
                <div className="w-32 h-px bg-zeus-gold/60"></div>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-serif text-zeus-gold mb-8 tracking-wider">
                {t('ourOriginHistory')}
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="story-card">
                <h3 className="text-3xl md:text-4xl font-serif text-zeus-gold mb-6 tracking-wide">
                  {t('ourFoundations')}
                </h3>
                <p className="text-xl text-zeus-white/80 font-serif leading-relaxed mb-6 italic">
                  {t('familyFounded')}
                </p>
                <p className="text-lg text-zeus-white/70 font-serif leading-relaxed italic">
                  "{t('qualityTraditionCup')}"
                </p>
              </div>
              
              <div className="story-card">
                <h3 className="text-3xl md:text-4xl font-serif text-zeus-gold mb-6 tracking-wide">
                  {t('ourEvolution')}
                </h3>
                <p className="text-xl text-zeus-white/80 font-serif leading-relaxed mb-6 italic">
                  {t('todayEveryBean')}
                </p>
                <p className="text-lg text-zeus-white/70 font-serif leading-relaxed italic">
                  "{t('sensorialExperience')}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MVV Section - Classical Greek Style */}
      <section className="mvv-section relative py-32 bg-gradient-to-b from-black/90 to-zeus-brown/80 overflow-hidden">

        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center mb-12">
              <div className="w-32 h-px bg-zeus-gold/60"></div>
              <div className="mx-8 flex items-center space-x-3">
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                <Heart className="text-zeus-gold" size={36} />
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
              </div>
              <div className="w-32 h-px bg-zeus-gold/60"></div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-zeus-gold mb-8 tracking-wider">
              {t('ourValues')}
            </h2>
            
            <p className="text-xl md:text-2xl text-zeus-white/80 font-serif leading-relaxed italic max-w-4xl mx-auto">
              {t('fundamentalPrinciples')}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 max-w-7xl mx-auto">
            {/* Missão */}
            <div className="mvv-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
              {/* Classical corner ornaments */}
              <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
              
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-20 h-20 bg-gradient-to-br from-zeus-red to-zeus-brown rounded-full flex items-center justify-center relative z-10">
                  <Target className="text-white" size={40} />
                </div>
              </div>
              
              <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('mission')}</h3>
              <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                {t('missionText')}
              </p>
              
              {/* Decorative elements */}
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-300"></div>
                <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse delay-600"></div>
              </div>
            </div>
            
            {/* Visão */}
            <div className="mvv-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
              {/* Classical corner ornaments */}
              <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
              
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-20 h-20 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center relative z-10">
                  <Eye className="text-white" size={40} />
                </div>
              </div>
              
              <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('vision')}</h3>
              <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                {t('visionText')}
              </p>
              
              {/* Decorative elements */}
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse delay-300"></div>
                <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-600"></div>
              </div>
            </div>
            
            {/* Valores */}
            <div className="mvv-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
              {/* Classical corner ornaments */}
              <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
              <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
              
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-20 h-20 bg-gradient-to-br from-zeus-brown to-zeus-red rounded-full flex items-center justify-center relative z-10">
                  <Heart className="text-white" size={40} />
                </div>
              </div>
              
              <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('values')}</h3>
              <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                {t('valuesText')}
              </p>
              
              {/* Decorative elements */}
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-zeus-brown rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-300"></div>
                <div className="w-2 h-2 bg-zeus-brown rounded-full animate-pulse delay-600"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Detail Section */}
      <section className="values-detail relative py-32 bg-gradient-to-b from-zeus-brown to-black text-white overflow-hidden">
        {/* Classical overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="flex items-center justify-center mb-12">
                <div className="w-32 h-px bg-zeus-gold/60"></div>
                <div className="mx-8 flex items-center space-x-3">
                  <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                  <Shield className="text-zeus-gold" size={36} />
                  <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                </div>
                <div className="w-32 h-px bg-zeus-gold/60"></div>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-serif text-zeus-gold mb-8 tracking-wider">
                {t('valuesInAction')}
              </h2>
              
              <p className="text-xl md:text-2xl text-zeus-white/80 font-serif leading-relaxed italic max-w-4xl mx-auto">
                Como aplicamos nossos valores fundamentais no dia a dia.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
              <div className="value-item relative bg-black/50 backdrop-blur-sm border-2 border-zeus-gold/30 p-8 hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center mr-4">
                    <Users className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-serif text-zeus-gold tracking-wide">{t('customerWellbeing')}</h3>
                </div>
                <p className="text-zeus-white/80 font-serif leading-relaxed italic">
                  {t('customerWellbeingDesc')}
                </p>
              </div>
              
              <div className="value-item relative bg-black/50 backdrop-blur-sm border-2 border-zeus-gold/30 p-8 hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-zeus-red to-zeus-brown rounded-full flex items-center justify-center mr-4">
                    <Shield className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-serif text-zeus-gold tracking-wide">{t('respectLife')}</h3>
                </div>
                <p className="text-zeus-white/80 font-serif leading-relaxed italic">
                  {t('respectLifeDesc')}
                </p>
              </div>
              
              <div className="value-item relative bg-black/50 backdrop-blur-sm border-2 border-zeus-gold/30 p-8 hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-zeus-brown to-zeus-red rounded-full flex items-center justify-center mr-4">
                    <Globe className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-serif text-zeus-gold tracking-wide">{t('legalCompliance')}</h3>
                </div>
                <p className="text-zeus-white/80 font-serif leading-relaxed italic">
                  {t('legalComplianceDesc')}
                </p>
              </div>
              
              <div className="value-item relative bg-black/50 backdrop-blur-sm border-2 border-zeus-gold/30 p-8 hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center mr-4">
                    <Heart className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-serif text-zeus-gold tracking-wide">{t('socialCommitment')}</h3>
                </div>
                <p className="text-zeus-white/80 font-serif leading-relaxed italic">
                  {t('socialCommitmentDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Epic call-to-action buttons */}
      <section className="relative py-32 bg-gradient-to-b from-black/90 to-zeus-brown/80 overflow-hidden">
        {/* Greek temple columns effect */}
        <div className="absolute inset-0">
          <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
          <div className="absolute left-20 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/20 to-transparent"></div>
          <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
          <div className="absolute right-20 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/20 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-12">
              <div className="w-32 h-px bg-zeus-gold/60"></div>
              <div className="mx-8 flex items-center space-x-3">
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                <Coffee className="text-zeus-gold" size={36} />
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
              </div>
              <div className="w-32 h-px bg-zeus-gold/60"></div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-zeus-gold mb-8 tracking-wider">
              {t('joinTheLegacy')}
            </h2>
            
            <p className="text-xl md:text-2xl text-zeus-white/80 font-serif leading-relaxed italic max-w-4xl mx-auto">
              {t('joinCompanyValues')}
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 justify-center items-center px-4 mb-16">
            <button 
              onClick={openWhatsApp}
              className="w-full max-w-xs lg:max-w-none lg:w-auto bg-gradient-to-r from-zeus-gold to-yellow-500 hover:from-yellow-500 hover:to-zeus-gold text-black px-8 sm:px-12 lg:px-16 py-4 sm:py-5 lg:py-6 text-base sm:text-lg font-bold tracking-wider transition-all duration-500 hover:scale-110 hover:shadow-2xl transform rounded-lg"
            >
              {t('beOurPartner')}
            </button>
            <button 
              onClick={openWhatsApp}
              className="w-full max-w-xs lg:max-w-none lg:w-auto border-2 border-zeus-gold text-zeus-gold hover:bg-zeus-gold hover:text-black px-8 sm:px-12 lg:px-16 py-4 sm:py-5 lg:py-6 text-base sm:text-lg font-bold tracking-wider transition-all duration-500 hover:scale-110 hover:shadow-2xl transform rounded-lg"
            >
              {t('talkToUs')}
            </button>
          </div>
        </div>
      </section>
      

    </div>
  );
};

export default NossaHistoria;