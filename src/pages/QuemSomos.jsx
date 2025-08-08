import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Users, Globe, Coffee, Heart, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from '../components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const QuemSomos = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const t = (key) => getTranslation(key, currentLanguage);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Page title animation
      gsap.fromTo('.page-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }
      );

      // Content animation
      gsap.fromTo('.content-block', 
        { y: 80, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          stagger: 0.3,
          scrollTrigger: {
            trigger: '.content-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // Stats animation
      gsap.fromTo('.stat-card', 
        { scale: 0, opacity: 0 },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 1, 
          ease: 'elastic.out(1, 0.5)',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.stats-section',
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
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2061&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Classical dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
        
        {/* Classical Greek decorative elements */}
        <div className="absolute inset-0">

          
          {/* Greek geometric patterns */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-2 bg-gradient-to-r from-transparent via-zeus-gold/50 to-transparent"></div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-2 bg-gradient-to-r from-transparent via-zeus-gold/50 to-transparent"></div>
        </div>
        
        {/* Main title with classical ornaments */}
        <div className="relative z-10 text-center">

          <h1 className="page-title text-5xl md:text-6xl font-serif font-bold mb-6 tracking-widest text-zeus-white relative">
            {t('whoWeAre')}
            {/* Classical underline */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-px bg-zeus-gold"></div>
          </h1>
          

          
          {/* Epic subtitle */}
          <div className="bg-black/30 backdrop-blur-sm border border-zeus-gold/20 rounded-lg p-8 mx-auto max-w-3xl mb-24">
            <p className="text-xl md:text-2xl text-zeus-white leading-relaxed font-serif italic">
              "{t('essenceDescription')}"
            </p>
            <div className="flex justify-center mt-6">
              <div className="w-12 h-px bg-zeus-gold"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="content-section relative py-32 bg-gradient-to-b from-zeus-brown to-black overflow-hidden">
        {/* Classical background elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-zeus-gold/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-zeus-gold/30 to-transparent"></div>
        <div className="absolute top-32 left-20 w-64 h-64 bg-gradient-to-br from-zeus-gold/10 to-zeus-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-gradient-to-tl from-zeus-gold/8 to-zeus-red/5 rounded-full blur-3xl"></div>
        
        {/* Classical columns effect */}
        <div className="absolute left-0 top-1/4 w-1 h-32 bg-gradient-to-b from-transparent via-zeus-gold/20 to-transparent"></div>
        <div className="absolute right-0 top-1/3 w-1 h-40 bg-gradient-to-b from-transparent via-zeus-gold/20 to-transparent"></div>
        
        <div className="container mx-auto px-6">
          {/* Main content card */}
          <div className="content-block bg-black/40 backdrop-blur-sm p-6 md:p-16 rounded-2xl mb-16 shadow-2xl border-2 border-zeus-gold/30 relative">
            {/* Header with classical elements */}
            <div className="flex items-center justify-center mb-12">
              <Coffee className="w-12 h-12 text-zeus-gold mx-6" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-zeus-white mb-8 tracking-wider text-center">
              {t('ourEssence').split(' ')[0]} <span className="text-zeus-gold">{t('ourEssence').split(' ')[1]}</span>
            </h2>

            
            {/* Epic content */}
            <div className="prose prose-lg max-w-none text-zeus-white/90 leading-relaxed">
              <p className="text-xl mb-10 font-serif text-center italic text-zeus-white">
                "{t('originDescription')}"
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 mt-12 md:mt-16">
                <div>
                  <h3 className="text-2xl font-serif text-zeus-gold mb-6 text-center">{t('ourOrigin')}</h3>
                  <p className="text-lg text-zeus-white/80 text-justify leading-relaxed">
                    {t('foundedDescription')}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-zeus-gold mb-6 text-center">{t('ourMission')}</h3>
                  <p className="text-lg text-zeus-white/80 text-justify leading-relaxed">
                    {t('missionDescription')}
                  </p>
                </div>
              </div>
              
              <div className="bg-black/60 p-6 md:p-12 rounded-xl border-2 border-zeus-gold/40 mt-12 md:mt-16 relative">

                <blockquote className="text-lg md:text-2xl font-serif italic text-zeus-gold text-center leading-relaxed">
                  "{t('notJustCoffee')}"
                </blockquote>
                <p className="text-center text-zeus-gold/80 mt-6 font-serif tracking-widest">— {t('heroTitle')} —</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-b from-black to-zeus-brown relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-zeus-gold mb-8 tracking-wider">
              {t('ourSacredValues')}
            </h2>

          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {/* Passion */}
            <div className="value-card bg-black/50 backdrop-blur-sm p-10 rounded-xl shadow-2xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500 relative group">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#C71C27] rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-900 mx-auto">
                  <Heart className="w-10 h-10 text-[#D4AE57]" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-zeus-gold mb-6 text-center tracking-wider">{t('passion')}</h3>
              <div className="w-16 h-px bg-zeus-white/60 mx-auto mb-6"></div>
              <p className="text-zeus-white/80 text-center leading-relaxed font-light">
                {t('passionDescription')}
              </p>
            </div>
            
            {/* Excellence */}
            <div className="value-card bg-black/50 backdrop-blur-sm p-10 rounded-xl shadow-2xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500 relative group">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#C71C27] rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-900 mx-auto">
                  <Award className="w-10 h-10 text-[#D4AE57]" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-zeus-gold mb-6 text-center tracking-wider">{t('excellence')}</h3>
              <div className="w-16 h-px bg-zeus-white/60 mx-auto mb-6"></div>
              <p className="text-zeus-white/80 text-center leading-relaxed font-light">
                {t('excellenceDescription')}
              </p>
            </div>
            
            {/* Community */}
            <div className="value-card bg-black/50 backdrop-blur-sm p-10 rounded-xl shadow-2xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500 relative group">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#C71C27] rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-900 mx-auto">
                  <Users className="w-10 h-10 text-[#D4AE57]" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-zeus-gold mb-6 text-center tracking-wider">{t('community')}</h3>
              <div className="w-16 h-px bg-zeus-white/60 mx-auto mb-6"></div>
              <p className="text-zeus-white/80 text-center leading-relaxed font-light">
                {t('communityDescription')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section py-32 bg-gradient-to-b from-zeus-brown to-black relative overflow-hidden">
        {/* Classical decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zeus-gold/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zeus-gold/50 to-transparent"></div>
        
        {/* Geometric patterns */}
        <div className="absolute top-10 left-10 w-32 h-32 border border-zeus-gold/20 rotate-45"></div>
        <div className="absolute top-10 right-10 w-32 h-32 border border-zeus-gold/20 rotate-45"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 border border-zeus-gold/20 rotate-45"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-zeus-gold/20 rotate-45"></div>
        
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif font-bold text-zeus-gold mb-6 tracking-wider">{t('ourGrandeur')}</h2>

          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="stat-card text-center">
              <div className="bg-black/60 p-4 md:p-8 rounded-xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500">
                <div className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-zeus-gold mb-2 md:mb-4">L+</div>
                <div className="text-zeus-white/80 font-serif tracking-wider text-xs md:text-sm">{t('sacredTemples')}</div>
                <div className="text-zeus-gold/60 text-xs mt-1 md:mt-2">{t('aroundWorld')}</div>
              </div>
            </div>
            
            <div className="stat-card text-center">
              <div className="bg-black/60 p-4 md:p-8 rounded-xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500">
                <div className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-zeus-gold mb-2 md:mb-4">∞</div>
                <div className="text-zeus-white/80 font-serif tracking-wider text-xs md:text-sm">{t('touchedSouls')}</div>
                <div className="text-zeus-gold/60 text-xs mt-1 md:mt-2">{t('byDivinity')}</div>
              </div>
            </div>
            
            <div className="stat-card text-center">
              <div className="bg-black/60 p-4 md:p-8 rounded-xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500">
                <div className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-zeus-gold mb-2 md:mb-4">XV</div>
                <div className="text-zeus-white/80 font-serif tracking-wider text-xs md:text-sm">{t('yearsGlory')}</div>
                <div className="text-zeus-gold/60 text-xs mt-1 md:mt-2">{t('ofTradition')}</div>
              </div>
            </div>
            
            <div className="stat-card text-center">
              <div className="bg-black/60 p-4 md:p-8 rounded-xl border-2 border-zeus-gold/30 hover:border-zeus-gold/60 transition-all duration-500">
                <div className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-zeus-gold mb-2 md:mb-4">⚡</div>
                <div className="text-zeus-white/80 font-serif tracking-wider text-xs md:text-sm">{t('divinePower')}</div>
                <div className="text-zeus-gold/60 text-xs mt-1 md:mt-2">{t('inEachSip')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative py-32 bg-gradient-to-b from-black to-zeus-brown overflow-hidden">
        {/* Classical background elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-zeus-gold/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-zeus-gold/40 to-transparent"></div>
        
        {/* Ornamental patterns */}
        <div className="absolute top-20 left-20 w-40 h-40 border-2 border-zeus-gold/10 rotate-45 rounded-lg"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border-2 border-zeus-gold/10 rotate-45 rounded-lg"></div>

        
        {/* Mystical glow effects */}
        <div className="absolute top-32 left-32 w-72 h-72 bg-gradient-to-br from-zeus-gold/8 to-zeus-red/4 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-96 h-96 bg-gradient-to-tl from-zeus-gold/6 to-zeus-red/3 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Epic header */}
          <div className="mb-16">
            <div className="flex items-center justify-center mb-8">
              <div className="w-24 h-px bg-zeus-gold/60"></div>
              <div className="mx-6 w-6 h-6 bg-zeus-gold rotate-45"></div>
              <div className="w-24 h-px bg-zeus-gold/60"></div>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-zeus-white mb-8 tracking-wider">
              {t('joinOurLegend')}
            </h2>
            

          </div>
          
          {/* Epic description */}
          <div className="bg-black/60 backdrop-blur-sm p-12 rounded-2xl border-2 border-zeus-gold/30 mb-16 relative">
            
            <p className="text-2xl md:text-3xl text-zeus-white font-serif italic leading-relaxed max-w-4xl mx-auto">
              "{t('joinLegacyDescription')}"
            </p>
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <button 
              onClick={openWhatsApp}
              className="group relative px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-zeus-gold to-zeus-red hover:from-zeus-red hover:to-zeus-gold text-black font-serif font-bold text-base md:text-lg tracking-widest transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 border-zeus-gold rounded-lg overflow-hidden"
            >
              {t('knowOurLine')}
            </button>
            
            <button 
              onClick={openWhatsApp}
              className="group relative px-8 md:px-12 py-4 md:py-5 bg-black/60 hover:bg-black/80 text-zeus-gold hover:text-zeus-white font-serif font-bold text-base md:text-lg tracking-widest transition-all duration-500 hover:scale-105 hover:shadow-2xl border-2 border-zeus-gold/60 hover:border-zeus-gold rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zeus-gold/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <span className="relative z-10">{t('getInTouch')}</span>
            </button>
          </div>
          

        </div>
      </section>
    </div>
  );
};

export default QuemSomos;