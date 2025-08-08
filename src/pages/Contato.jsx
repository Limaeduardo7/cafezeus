import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, Mail, Send, User, MessageSquare, Crown, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from '../components/WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

const Contato = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const t = (key) => getTranslation(key, currentLanguage);
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    mensagem: ''
  });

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

      // Form animation
      gsap.fromTo('.contact-form', 
        { x: -100, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );

      // Info cards animation
      gsap.fromTo('.info-card', 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Instead of sending to backend, open WhatsApp with the message
    openWhatsApp();
    
    // Reset form
    setFormData({
      nome: '',
      email: '',
      whatsapp: '',
      mensagem: ''
    });
  };

  return (
    <div ref={sectionRef} className="min-h-screen">
      {/* Hero Section - Minimalist */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 bg-gradient-to-b from-zeus-brown to-black">
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10 max-w-4xl">
          <div className="mb-8">
            <div className="w-16 h-16 bg-zeus-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="text-zeus-brown" size={32} />
            </div>
          </div>
          
          <h1 className="hero-title text-5xl md:text-7xl font-serif font-bold mb-6 text-white leading-tight">
            {t('contactUs')}
          </h1>
          
          <h2 className="hero-subtitle text-xl md:text-2xl font-light mb-12 text-gray-300 max-w-2xl mx-auto">
            {t('contactDescription')}
          </h2>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="contact-section py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className="contact-form">
                <h3 className="text-2xl font-bold text-zeus-brown mb-8">
                  {t('contactForm')}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nome" className="block text-sm font-medium text-zeus-brown mb-2">
                        {t('name')}
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zeus-gold focus:border-zeus-gold"
                        placeholder={t('yourName')}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-zeus-brown mb-2">
                        {t('email')}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zeus-gold focus:border-zeus-gold"
                        placeholder={t('yourEmail')}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-medium text-zeus-brown mb-2">
                      {t('whatsapp')}
                    </label>
                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zeus-gold focus:border-zeus-gold"
                      placeholder={t('yourPhone')}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-zeus-brown mb-2">
                      {t('message')}
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zeus-gold focus:border-zeus-gold resize-none"
                      placeholder={t('yourMessage')}
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-zeus-brown hover:bg-zeus-brown/90 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
                  >
                    {t('sendMessage')}
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="contact-info">
                <h3 className="text-2xl font-bold text-zeus-brown mb-8">
                  {t('contactInfo')}
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <MapPin className="text-zeus-gold" size={20} />
                    <div>
                      <h4 className="font-medium text-zeus-brown mb-1">{t('address')}</h4>
                      <p className="text-zeus-brown/70 text-sm">
                        {t('addressText')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Clock className="text-zeus-gold" size={20} />
                    <div>
                      <h4 className="font-medium text-zeus-brown mb-1">{t('schedule')}</h4>
                      <p className="text-zeus-brown/70 text-sm">
                        {t('scheduleText')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Phone className="text-zeus-gold" size={20} />
                    <div>
                      <h4 className="font-medium text-zeus-brown mb-1">{t('phone')}</h4>
                      <p className="text-zeus-brown/70 text-sm">
                        <a href="tel:+5511999999999" className="hover:text-zeus-gold transition-colors">
                          {t('phoneText')}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail className="text-zeus-gold" size={20} />
                    <div>
                      <h4 className="font-medium text-zeus-brown mb-1">{t('emailContact')}</h4>
                      <p className="text-zeus-brown/70 text-sm">
                        <a href="mailto:contato@cafezeus.com.br" className="hover:text-zeus-gold transition-colors">
                          {t('emailText')}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contato;