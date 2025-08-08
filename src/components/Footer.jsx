import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, ArrowUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { useWhatsApp } from './WhatsAppButton';

const Footer = () => {
  const { currentLanguage } = useLanguage();
  const { openWhatsApp } = useWhatsApp();
  const t = (key) => getTranslation(key, currentLanguage);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-zeus-brown text-white relative overflow-hidden" style={{backgroundImage: "url('/Textura Café Rodapé.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-zeus-brown/80"></div>
      <div className="relative z-10">
        {/* Main footer content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo and description */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex justify-center">
                <img src="/Logo Dourada.png" alt="Café Zeus" className="h-20 w-auto shadow-lg mb-3" />
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {t('footerDescription')}
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-zeus-gold">{t('contact')}</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-zeus-gold mt-1 flex-shrink-0" size={16} />
                  <div className="text-sm text-gray-300">
                    <p>Av. Paulista, 2073 – Consolação</p>
                    <p>São Paulo – SP, 01311-300</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="text-zeus-gold flex-shrink-0" size={16} />
                  <div className="text-sm text-gray-300">
                    <p>{t('scheduleText')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-zeus-gold">{t('quickLinks')}</h4>
              <div className="space-y-2">
                <Link to="/quem-somos" className="block text-gray-300 hover:text-zeus-gold transition-colors duration-300 text-sm">
                  {t('aboutUs')}
                </Link>
                <Link to="/nossa-historia" className="block text-gray-300 hover:text-zeus-gold transition-colors duration-300 text-sm">
                  {t('ourStory')}
                </Link>
                <Link to="/seja-afiliado" className="block text-gray-300 hover:text-zeus-gold transition-colors duration-300 text-sm">
                  {t('affiliate')}
                </Link>
                <Link to="/contato" className="block text-gray-300 hover:text-zeus-gold transition-colors duration-300 text-sm">
                  {t('contact')}
                </Link>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-zeus-gold">{t('newsletter')}</h4>
              <p className="text-sm text-gray-300 mb-4">
                {t('newsletterDescription')}
              </p>
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert('Obrigado por se inscrever!'); }}>
                <div>
                  <input
                    type="email"
                    placeholder={t('yourEmail')}
                    required
                    className="w-full px-3 py-2 bg-white/10 border border-zeus-gold/30 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-zeus-gold focus:ring-1 focus:ring-zeus-gold transition-colors duration-300 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="w-full bg-zeus-gold hover:bg-zeus-gold/80 text-zeus-brown font-medium py-2 px-4 rounded-md transition-colors duration-300 text-sm"
                >
                  {t('subscribe')}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zeus-gold/20">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col items-center space-y-4">
              {/* Back to top button */}
              <button
                onClick={scrollToTop}
                className="bg-zeus-gold hover:bg-zeus-gold/80 text-zeus-brown p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg group"
                aria-label="Voltar ao topo"
              >
                <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
              </button>

              <div className="text-center space-y-4">
                <div>
                  <p className="text-sm text-gray-300">
                    © {t('rights')} Café Zeus Ltda.
                  </p>
                  <p className="text-sm text-gray-400">
                    CNPJ: 44.540.092/0001-78
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">
                    {t('copyright')}
                  </p>
                  <p className="text-xs text-gray-400 mb-2">
                    {t('priceDisclaimer')}
                  </p>
                  <p className="text-xs text-gray-400">
                    {t('madeBy')} <a href="https://merakigroup.site" target="_blank" rel="noopener noreferrer" className="text-zeus-gold hover:text-zeus-gold/80 transition-colors duration-300">Meraki Group</a>.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-zeus-gold/5 rounded-full -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-zeus-red/5 rounded-full translate-x-12 translate-y-12"></div>
    </footer>
  );
};

export default Footer;