import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, DollarSign, Award, Users, Globe, CheckCircle, ArrowRight, Star, Crown, Zap, Target, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from '../components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const SejaAfiliado = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const t = (key) => getTranslation(key, currentLanguage);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.fromTo('.hero-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }
      );

      gsap.fromTo('.hero-subtitle', 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo('.hero-description', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6 }
      );

      // Benefits animation
      gsap.fromTo('.benefit-card', 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.benefits-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // Reasons animation
      gsap.fromTo('.reason-item', 
        { x: -50, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.reasons-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // CTA animation
      gsap.fromTo('.cta-section', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-screen">
      {/* Hero Section - Minimalist */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 bg-gradient-to-b from-zeus-brown to-black">
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10 max-w-4xl">
          <div className="mb-8">
            <div className="w-16 h-16 bg-zeus-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Crown className="text-zeus-brown" size={32} />
            </div>
          </div>
          
          <h1 className="hero-title text-5xl md:text-7xl font-serif font-bold mb-6 text-white leading-tight">
            {t('becomeAffiliate')}
          </h1>
          
          <h2 className="hero-subtitle text-xl md:text-2xl font-light mb-12 text-gray-300 max-w-2xl mx-auto">
            {t('transformPassion')}
          </h2>
          
          {/* Call to action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={openWhatsApp}
              className="bg-zeus-gold text-zeus-brown px-8 py-3 rounded-lg font-semibold text-lg hover:bg-zeus-gold/90 transition-all duration-300"
            >
              {t('startNow')}
            </button>
            <button 
              onClick={openWhatsApp}
              className="border border-zeus-gold text-zeus-gold px-8 py-3 rounded-lg font-semibold text-lg hover:bg-zeus-gold/10 transition-all duration-300"
            >
              {t('learnMore')}
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section py-32 bg-gradient-to-b from-zeus-brown to-black text-white overflow-hidden relative">
        {/* Classical overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-20">
              <div className="flex items-center justify-center mb-8">
                <div className="h-px bg-gradient-to-r from-transparent via-zeus-gold to-transparent w-32"></div>
                <div className="mx-8 relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center relative z-10">
                    <Target className="text-white" size={32} />
                  </div>
                  <div className="absolute inset-0 bg-zeus-gold/20 rounded-full animate-pulse"></div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-zeus-gold to-transparent w-32"></div>
              </div>
              
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-zeus-gold mb-6 tracking-wide">
                {t('successPillars')}
              </h2>
              
              <p className="text-xl text-zeus-white/80 max-w-4xl mx-auto leading-relaxed font-serif italic">
                {t('discoverProsper')}
              </p>
            </div>

            <div className="grid lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 max-w-7xl mx-auto">
              {/* Benefit 1 - Retorno Garantido */}
              <div className="benefit-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
                {/* Classical corner ornaments */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
                
                <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="w-20 h-20 bg-gradient-to-br from-zeus-red to-zeus-brown rounded-full flex items-center justify-center relative z-10">
                    <TrendingUp className="text-white" size={40} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('guaranteedReturn')}</h3>
                <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                  {t('investmentMargin')}
                </p>
                
                {/* Decorative elements */}
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-300"></div>
                  <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse delay-600"></div>
                </div>
              </div>
              
              {/* Benefit 2 - Marca Premium */}
              <div className="benefit-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
                {/* Classical corner ornaments */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
                
                <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="w-20 h-20 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center relative z-10">
                    <Award className="text-white" size={40} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('premiumBrand')}</h3>
                <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                  {t('brandStrength')}
                </p>
                
                {/* Decorative elements */}
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-zeus-red rounded-full animate-pulse delay-300"></div>
                  <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-600"></div>
                </div>
              </div>
              
              {/* Benefit 3 - Suporte Completo */}
              <div className="benefit-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
                {/* Classical corner ornaments */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
                
                <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="w-20 h-20 bg-gradient-to-br from-zeus-brown to-zeus-red rounded-full flex items-center justify-center relative z-10">
                    <Shield className="text-white" size={40} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('completeSupport')}</h3>
                <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                  {t('specializedTraining')}
                </p>
                
                {/* Decorative elements */}
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-zeus-brown rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-300"></div>
                  <div className="w-2 h-2 bg-zeus-brown rounded-full animate-pulse delay-600"></div>
                </div>
              </div>
              
              {/* Benefit 4 - Expansão Estratégica */}
              <div className="benefit-card relative bg-black/50 backdrop-blur-sm border-4 border-zeus-gold/30 p-10 text-center hover:bg-black/70 hover:border-zeus-gold transition-all duration-700 group transform hover:scale-105">
                {/* Classical corner ornaments */}
                <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-zeus-gold/60"></div>
                <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-zeus-gold/60"></div>
                
                <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-all duration-700 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-zeus-gold/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center relative z-10">
                    <Globe className="text-white" size={40} />
                  </div>
                </div>
                
                <h3 className="text-3xl font-serif mb-6 text-zeus-gold tracking-wide">{t('strategicExpansion')}</h3>
                <p className="text-zeus-white/80 font-serif leading-relaxed mb-8 italic text-lg">
                  {t('growingMarket')}
                </p>
                
                {/* Decorative elements */}
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-zeus-gold rounded-full animate-pulse delay-300"></div>
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse delay-600"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Call to Action Section */}
      <section className="cta-section py-32 bg-gradient-to-b from-zeus-brown to-black text-white relative overflow-hidden">
        {/* Classical overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Classical ornamental header */}
            <div className="mb-12">
              <div className="flex items-center justify-center mb-6">
                <div className="h-px bg-gradient-to-r from-transparent via-zeus-gold to-transparent w-32"></div>
                <div className="mx-8 relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-zeus-gold to-yellow-500 rounded-full flex items-center justify-center relative z-10">
                    <Zap className="text-white" size={40} />
                  </div>
                  <div className="absolute inset-0 bg-zeus-gold/20 rounded-full animate-pulse"></div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-zeus-gold to-transparent w-32"></div>
              </div>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight text-zeus-gold tracking-wide">
              {t('becomeAffiliateTransform')}
            </h2>
            
            <p className="text-xl md:text-2xl mb-12 text-gray-200 leading-relaxed font-light">
              {t('affiliateDescription')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button onClick={openWhatsApp} className="group bg-gradient-to-r from-zeus-gold to-yellow-500 text-zeus-brown px-12 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl border border-zeus-gold/20">
                {t('startJourney')}
              </button>
              
              <button onClick={openWhatsApp} className="group border-2 border-zeus-gold/50 text-zeus-gold px-12 py-4 rounded-lg font-bold text-lg hover:bg-zeus-gold/10 transition-all duration-300">
                {t('learnMore')}
              </button>
            </div>

            <div 
              className="mt-12 p-8 rounded-xl border border-zeus-gold/20 relative overflow-hidden"
              style={{
                backgroundImage: `url('/Untitled design (23).png')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-0 bg-zeus-red/80"></div>
              <div className="relative z-10">
                <p className="text-lg text-white mb-4 font-semibold">
                  {t('limitedPositions')}
                </p>
                <p className="text-white/90">
                  {t('guaranteeExclusivity')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SejaAfiliado;