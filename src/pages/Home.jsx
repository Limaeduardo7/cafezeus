import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Zap, Coffee, Crown, Star, Users, Award, Heart, Shield, Globe, Calendar, Clock } from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from '../components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const heroRef = useRef(null);
  const cupRef = useRef(null);
  const lightningRef = useRef(null);
  const columnsRef = useRef(null);
  const mistRef = useRef(null);
  
  // Countdown state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Calculate countdown to August 31, 2025
  useEffect(() => {
    const targetDate = new Date('2025-08-31T23:59:59').getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo('.hero-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      );

      gsap.fromTo('.hero-subtitle', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.8 }
      );

      gsap.fromTo('.hero-buttons', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.1 }
      );

      // Cup animation
      gsap.fromTo(cupRef.current, 
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 2, ease: 'elastic.out(1, 0.5)', delay: 0.3 }
      );

      // Lightning animation
      gsap.fromTo(lightningRef.current, 
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 1.5 }
      );

      // Floating animation for cup
      gsap.to(cupRef.current, {
        y: -20,
        duration: 3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1
      });

      // Parallax effect for columns
      gsap.to('.column', {
        y: -100,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      // Mist animation
      gsap.to('.mist', {
        x: 100,
        opacity: 0.3,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2
        }
      });

      // Features animation
      gsap.fromTo('.feature-card', 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.features-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Image Slider Section */}
      <section className="relative h-96 lg:h-[28rem] xl:h-[32rem] pt-20 overflow-hidden">
        <HeroSlider />
      </section>

      {/* Golden divider */}
      <div className="w-full h-1 bg-zeus-gold"></div>

      {/* Hero Content Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28"
        style={{
          backgroundImage: `url('/Untitled design (23).png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#C71C27]/70 via-[#552B18]/95 to-[#552B18]"></div>


        {/* Launch Content */}
        <div className="relative z-30 text-center px-4 max-w-6xl mx-auto pb-24">
          <div className="space-y-12">
            
            {/* Launch Badge */}
            <div className="inline-flex items-center gap-3 bg-zeus-gold backdrop-blur-sm border border-zeus-gold/40 rounded-full px-6 py-3 mb-8">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="text-zeus-brown font-semibold tracking-wide">{getTranslation('officialLaunch', currentLanguage)}</span>
            </div>
            
            {/* Main Launch Title */}
            <div className="space-y-6">
              <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-serif text-white tracking-wider leading-tight font-bold drop-shadow-lg">
                {getTranslation('heroTitle', currentLanguage)}
              </h1>
              <h2 className="hero-subtitle text-xl md:text-3xl lg:text-4xl font-serif text-zeus-gold tracking-wide font-semibold drop-shadow-lg">
                {getTranslation('heroSubtitle', currentLanguage)}
              </h2>
              <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-lg">
                {getTranslation('heroDescription', currentLanguage)}
              </p>
            </div>
            
            {/* Countdown Timer */}
            <div className="bg-white/80 backdrop-blur-md border border-[#C71C27]/30 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto shadow-lg">
              <div className="flex items-center justify-center gap-3 mb-8">
                <Clock className="text-[#C71C27]" size={32} />
                <h3 className="text-2xl md:text-3xl font-serif text-[#552B18] tracking-wide font-bold">
                  {getTranslation('countdown', currentLanguage)}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                <div className="border border-[#C71C27]/30 rounded-xl p-4 md:p-6 relative overflow-hidden" 
                     style={{
                       backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                       backgroundSize: '200%',
                       backgroundPosition: 'center'
                     }}>
                  <div className="relative z-10">
                    <div className="text-3xl md:text-5xl font-bold text-zeus-gold mb-2 drop-shadow-lg">
                      {timeLeft.days.toString().padStart(2, '0')}
                    </div>
                    <div className="text-sm md:text-base text-white uppercase tracking-wide font-medium drop-shadow-lg">
                      {getTranslation('days', currentLanguage)}
                    </div>
                  </div>
                </div>
                
                <div className="border border-[#C71C27]/30 rounded-xl p-4 md:p-6 relative overflow-hidden" 
                     style={{
                       backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                       backgroundSize: '200%',
                       backgroundPosition: 'center'
                     }}>
                  <div className="relative z-10">
                    <div className="text-3xl md:text-5xl font-bold text-zeus-gold mb-2 drop-shadow-lg">
                      {timeLeft.hours.toString().padStart(2, '0')}
                    </div>
                    <div className="text-sm md:text-base text-white uppercase tracking-wide font-medium drop-shadow-lg">
                      {getTranslation('hours', currentLanguage)}
                    </div>
                  </div>
                </div>
                
                <div className="border border-[#C71C27]/30 rounded-xl p-4 md:p-6 relative overflow-hidden" 
                     style={{
                       backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                       backgroundSize: '200%',
                       backgroundPosition: 'center'
                     }}>
                  <div className="relative z-10">
                    <div className="text-3xl md:text-5xl font-bold text-zeus-gold mb-2 drop-shadow-lg">
                      {timeLeft.minutes.toString().padStart(2, '0')}
                    </div>
                    <div className="text-sm md:text-base text-white uppercase tracking-wide font-medium drop-shadow-lg">
                      {getTranslation('minutes', currentLanguage)}
                    </div>
                  </div>
                </div>
                
                <div className="border border-[#C71C27]/30 rounded-xl p-4 md:p-6 relative overflow-hidden" 
                     style={{
                       backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
                       backgroundSize: '200%',
                       backgroundPosition: 'center'
                     }}>
                  <div className="relative z-10">
                    <div className="text-3xl md:text-5xl font-bold text-zeus-gold mb-2 drop-shadow-lg">
                      {timeLeft.seconds.toString().padStart(2, '0')}
                    </div>
                    <div className="text-sm md:text-base text-white uppercase tracking-wide font-medium drop-shadow-lg">
                      {getTranslation('seconds', currentLanguage)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-[#552B18]">
                <Calendar size={20} />
                <span className="text-lg font-medium">{getTranslation('launchDate', currentLanguage)}</span>
              </div>
            </div>
            

            


          </div>
        </div>
      </section>

      {/* About Section - Classical Greek Style */}
      <section className="relative py-32 bg-gradient-to-b from-[#552B18] to-amber-900 overflow-hidden">
        {/* Classical Greek background pattern - removed */}
        
        {/* Greek temple columns effect */}
        <div className="absolute inset-0">
          <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
          <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-zeus-gold/30 to-transparent"></div>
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
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-12 tracking-wider leading-tight">
              {getTranslation('ourHistory', currentLanguage)}
            </h2>
            
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-16 tracking-wide">
              {getTranslation('ofQuality', currentLanguage)} <span className="text-zeus-gold">{getTranslation('premium', currentLanguage)}</span>
            </h3>
            
            <div className="bg-white/80 border-2 border-zeus-gold/30 p-6 md:p-8 mx-auto max-w-2xl">
              <p className="text-sm md:text-base lg:text-lg text-gray-700 font-serif leading-relaxed italic text-center px-2 md:px-4">
                "{getTranslation('historyDescription', currentLanguage)}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mt-20">
              <div className="text-center group">
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-8 border-4 border-zeus-gold/60 bg-white/90 flex items-center justify-center group-hover:border-zeus-gold group-hover:bg-white transition-all duration-700 transform group-hover:scale-110">
                    <Crown className="text-[#C71C27]" size={40} />
                  </div>
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-zeus-gold/80"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-zeus-gold/80"></div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 tracking-wide">{getTranslation('premiumQuality', currentLanguage)}</h3>
                <p className="text-white/90 font-serif leading-relaxed italic">
                  "{getTranslation('premiumQualityDesc', currentLanguage)}"
                </p>
              </div>
              
              <div className="text-center group">
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-8 border-4 border-zeus-gold/60 bg-white/90 flex items-center justify-center group-hover:border-zeus-gold group-hover:bg-white transition-all duration-700 transform group-hover:scale-110">
                    <Zap className="text-[#C71C27]" size={40} />
                  </div>
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-zeus-gold/80"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-zeus-gold/80"></div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 tracking-wide">{getTranslation('energyVitality', currentLanguage)}</h3>
                <p className="text-white/90 font-serif leading-relaxed italic">
                  "{getTranslation('energyVitalityDesc', currentLanguage)}"
                </p>
              </div>
              
              <div className="text-center group">
                <div className="relative">
                  <div className="w-24 h-24 mx-auto mb-8 border-4 border-zeus-gold/60 bg-white/90 flex items-center justify-center group-hover:border-zeus-gold group-hover:bg-white transition-all duration-700 transform group-hover:scale-110">
                    <Heart className="text-[#C71C27]" size={40} />
                  </div>
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-zeus-gold/80"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-zeus-gold/80"></div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 tracking-wide">{getTranslation('traditionInnovation', currentLanguage)}</h3>
                <p className="text-white/90 font-serif leading-relaxed italic">
                  "{getTranslation('traditionInnovationDesc', currentLanguage)}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section - Classical Greek Style */}
      <section className="relative py-32 bg-gradient-to-b from-[#C71C27] to-red-700 overflow-hidden">
        
        {/* Floating Coffee Image - Right Side */}
        <div className="absolute top-20 right-10 z-5 opacity-20 transform rotate-12">
          <img 
            src="/Untitled design (26).png" 
            alt="Café Zeus Premium" 
            className="w-80 h-80 md:w-96 md:h-96 lg:w-112 lg:h-112 xl:w-128 xl:h-128 object-contain"
          />
        </div>
        
        {/* Greek temple architecture effect - removed */}
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            {/* Classical ornamental header */}
            <div className="flex items-center justify-center mb-12">
              <div className="w-32 h-px bg-zeus-gold/60"></div>
              <div className="mx-8 flex items-center space-x-3">
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
                <Coffee className="text-zeus-gold" size={36} />
                <div className="w-4 h-4 bg-zeus-gold/60 transform rotate-45"></div>
              </div>
              <div className="w-32 h-px bg-zeus-gold/60"></div>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 tracking-wider leading-tight font-bold">
              {getTranslation('ourCollection', currentLanguage)}
            </h2>
            
            <h3 className="text-3xl md:text-4xl font-serif text-white mb-12 tracking-wide">
              <span className="text-zeus-gold">{getTranslation('premium', currentLanguage)}</span>
            </h3>
            
            <div className="max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-white/90 font-serif leading-relaxed italic">
                {getTranslation('collectionDescription', currentLanguage)}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 max-w-7xl mx-auto">
             <div className="relative bg-white border-4 border-zeus-gold/30 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105 shadow-2xl">
               {/* Overlay branco sólido para garantir fundo totalmente branco */}
               <div className="absolute inset-0 bg-white z-0 rounded-sm"></div>
               <div className="relative z-10">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
               
               <div className="w-56 h-56 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                 <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <img 
                   src="/em grãos.png" 
                   alt="CAFÉ ZEUS EM GRÃOS" 
                   className="w-full h-full object-contain drop-shadow-2xl relative z-10"
                 />
               </div>
               <h3 className="text-3xl font-serif mb-6 text-[#552B18] tracking-wide font-bold">{getTranslation('grainsTitle', currentLanguage)}</h3>
                <p className="text-gray-600 font-serif leading-relaxed mb-8 italic text-lg">
                  {getTranslation('grainsDescription', currentLanguage)}
                </p>
                <div className="text-[#C71C27] font-serif text-xl tracking-widest border-t border-[#C71C27]/30 pt-4">{getTranslation('grainsType', currentLanguage)}</div>
               </div>
             </div>
             
             <div className="relative bg-white border-4 border-zeus-gold/30 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105 shadow-2xl">
               {/* Overlay branco sólido para garantir fundo totalmente branco */}
               <div className="absolute inset-0 bg-white z-0 rounded-sm"></div>
               <div className="relative z-10">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
               
               <div className="w-56 h-56 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                 <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <img 
                   src="/Copy of em grãos (1).png" 
                   alt="Café Zeus Torrado & Moído" 
                   className="w-full h-full object-contain drop-shadow-2xl relative z-10"
                 />
               </div>
               <h3 className="text-3xl font-serif mb-6 text-[#552B18] tracking-wide font-bold">{getTranslation('groundTitle', currentLanguage)}</h3>
                <p className="text-gray-600 font-serif leading-relaxed mb-8 italic text-lg">
                  {getTranslation('groundDescription', currentLanguage)}
                </p>
                <div className="text-[#C71C27] font-serif text-xl tracking-widest border-t border-[#C71C27]/30 pt-4">{getTranslation('groundType', currentLanguage)}</div>
               </div>
             </div>
             
             <div className="relative bg-white border-4 border-zeus-gold/30 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105 shadow-2xl">
               {/* Overlay branco sólido para garantir fundo totalmente branco */}
               <div className="absolute inset-0 bg-white z-0 rounded-sm"></div>
               <div className="relative z-10">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
               
               <div className="w-56 h-56 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                 <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <img 
                   src="/Copy of em grãos (2).png" 
                   alt="ZEUS SOLÚVEL SACHÊ" 
                   className="w-full h-full object-contain drop-shadow-2xl relative z-10"
                 />
               </div>
               <h3 className="text-3xl font-serif mb-6 text-[#552B18] tracking-wide font-bold">{getTranslation('solubleTile', currentLanguage)}</h3>
                <p className="text-gray-600 font-serif leading-relaxed mb-8 italic text-lg">
                  {getTranslation('solubleDescription', currentLanguage)}
                </p>
                <div className="text-[#C71C27] font-serif text-xl tracking-widest border-t border-[#C71C27]/30 pt-4">{getTranslation('solubleType', currentLanguage)}</div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-100 relative overflow-hidden">
        
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            {/* Ornamental header */}
            <div className="flex items-center justify-center mb-8">
              <div className="w-24 h-px bg-zeus-gold"></div>
              <div className="mx-6 text-zeus-gold text-2xl">⚡</div>
              <div className="w-24 h-px bg-zeus-gold"></div>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-8 text-[#552B18] tracking-wide font-bold">
              {getTranslation('customerReviews', currentLanguage)}
            </h2>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto font-serif italic leading-relaxed">
              {getTranslation('testimonialsDescription', currentLanguage)}
            </p>
            
            {/* Classical separator */}
            <div className="flex items-center justify-center mt-8">
              <div className="w-12 h-px bg-zeus-gold"></div>
              <div className="mx-4 w-2 h-2 bg-zeus-gold rotate-45"></div>
              <div className="w-12 h-px bg-zeus-gold"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 max-w-7xl mx-auto">
            <div className="relative bg-white/95 backdrop-blur-sm border-4 border-zeus-gold/50 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/80"></div>
              
              <div className="text-[#C71C27] text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-8 group-hover:scale-110 transition-transform duration-500">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-8 italic font-serif text-xl leading-relaxed">
                "{getTranslation('testimonial1', currentLanguage)}"
              </p>
              <div className="border-t border-zeus-gold/50 pt-6">
                 <div className="text-[#552B18] font-serif text-2xl tracking-wide font-bold">{getTranslation('testimonial1Author', currentLanguage)}</div>
                 <div className="text-gray-500 text-lg font-serif italic mt-2">{getTranslation('testimonial1Role', currentLanguage)}</div>
               </div>
            </div>
            
            <div className="relative bg-white/95 backdrop-blur-sm border-4 border-zeus-gold/50 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/80"></div>
              
              <div className="text-[#C71C27] text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-8 group-hover:scale-110 transition-transform duration-500">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-8 italic font-serif text-xl leading-relaxed">
                "{getTranslation('testimonial2', currentLanguage)}"
              </p>
              <div className="border-t border-zeus-gold/50 pt-6">
                 <div className="text-[#552B18] font-serif text-2xl tracking-wide font-bold">{getTranslation('testimonial2Author', currentLanguage)}</div>
                 <div className="text-gray-500 text-lg font-serif italic mt-2">{getTranslation('testimonial2Role', currentLanguage)}</div>
               </div>
            </div>
            
            <div className="relative bg-white/95 backdrop-blur-sm border-4 border-zeus-gold/50 p-10 text-center hover:bg-white hover:border-zeus-gold transition-all duration-700 group">
               {/* Classical corner ornaments */}
               <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/80"></div>
               <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/80"></div>
              
              <div className="text-zeus-gold text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-8 group-hover:scale-110 transition-transform duration-500">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 mb-8 italic font-serif text-xl leading-relaxed">
                "{getTranslation('testimonial3', currentLanguage)}"
              </p>
              <div className="border-t border-zeus-gold/50 pt-6">
                 <div className="text-[#552B18] font-serif text-2xl tracking-wide font-bold">{getTranslation('testimonial3Author', currentLanguage)}</div>
                 <div className="text-gray-500 text-lg font-serif italic mt-2">{getTranslation('testimonial3Role', currentLanguage)}</div>
               </div>
            </div>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-[#552B18] to-amber-900 relative overflow-hidden">
        {/* Epic background effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-radial from-[#C71C27]/30 to-transparent rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-radial from-[#C71C27]/20 to-transparent rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-radial from-[#C71C27]/20 to-transparent rounded-full"></div>
        </div>
        
        {/* Floating Coffee Cup - Left Side */}
        <div className="absolute bottom-32 left-10 z-5 opacity-25 transform -rotate-12 animate-pulse">
          <img 
            src="/Untitled design (24).png" 
            alt="Xícara de Café" 
            className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain"
          />
        </div>
        

        
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Epic ornamental header */}
          <div className="flex items-center justify-center mb-12">
            <div className="w-32 h-px bg-[#C71C27]"></div>
            <div className="mx-8 text-[#C71C27] text-4xl">⚡</div>
            <div className="w-32 h-px bg-[#C71C27]"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 text-white tracking-wide leading-tight font-bold">
            {getTranslation('experienceSuperiorQuality', currentLanguage)}
          </h2>
          
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-px bg-[#C71C27]"></div>
            <div className="mx-6 w-3 h-3 bg-[#C71C27] rotate-45"></div>
            <div className="w-16 h-px bg-[#C71C27]"></div>
          </div>
          
          <p className="text-2xl md:text-3xl text-white/90 mb-12 max-w-5xl mx-auto font-serif italic leading-relaxed">
            {getTranslation('ctaDescription', currentLanguage)}
          </p>
          
          {/* Epic call to action */}
          <div className="flex flex-col lg:flex-row gap-8 justify-center items-center mb-12">
            <button 
              onClick={openWhatsApp}
              className="relative group bg-gradient-to-r from-[#C71C27] to-red-600 text-white px-10 py-4 text-xl font-serif font-bold hover:from-red-600 hover:to-[#C71C27] transition-all duration-500 transform hover:scale-110 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-700"></div>
              <div className="flex items-center gap-3 relative z-10">
                <Zap size={28} />
                {getTranslation('discoverExcellence', currentLanguage)}
              </div>
            </button>
            
            <button 
              onClick={openWhatsApp}
              className="relative group border-4 border-white text-white px-10 py-4 text-xl font-serif font-bold hover:bg-white hover:text-[#552B18] transition-all duration-500 transform hover:scale-110 shadow-2xl"
            >
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <span className="relative z-10">{getTranslation('discoverMore', currentLanguage)}</span>
            </button>
          </div>
          
          {/* Classical separator */}
          <div className="flex items-center justify-center">
            <div className="w-24 h-px bg-zeus-gold/50"></div>
            <div className="mx-6 text-zeus-gold/70 text-xl">⚡</div>
            <div className="w-24 h-px bg-zeus-gold/50"></div>
          </div>
          
          <p className="text-lg text-white/70 font-serif italic mt-8">
            "{getTranslation('elevatingStandard', currentLanguage)}"
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;