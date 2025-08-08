import React, { useState, useEffect, useRef } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';

gsap.registerPlugin(ScrollTrigger);

const Galeria = () => {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const { currentLanguage } = useLanguage();
  const sectionRef = useRef(null);

  const mediaItems = [
    {
      id: 1,
      type: 'image',
      src: '/BNJV6391.JPG',
      alt: 'Café Zeus - Ambiente interno',
      title: 'Ambiente aconchegante'
    },
    {
      id: 2,
      type: 'image',
      src: '/BCMF9415.JPG',
      alt: 'Café Zeus - Produtos especiais',
      title: 'Produtos premium'
    },
    {
      id: 3,
      type: 'image',
      src: '/AXBN4987.JPG',
      alt: 'Café Zeus - Experiência única',
      title: 'Experiência Zeus'
    },
    {
      id: 4,
      type: 'image',
      src: '/AUAAE6056.JPG',
      alt: 'Café Zeus - Qualidade superior',
      title: 'Qualidade superior'
    },
    {
      id: 5,
      type: 'image',
      src: '/APUT1785.JPG',
      alt: 'Café Zeus - Tradição grega',
      title: 'Tradição grega'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Page title animation
      gsap.fromTo('.page-title', 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }
      );

      // Gallery items animation
      gsap.fromTo('.gallery-item', 
        { y: 80, opacity: 0, scale: 0.9 },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          duration: 1.2, 
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openModal = (media) => {
    setSelectedMedia(media);
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  return (
    <div ref={sectionRef} className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('/full-frame-shot-roasted-coffee-beans.jpg')",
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
          {/* Greek column patterns */}
          <div className="absolute left-10 top-1/4 w-1 h-32 bg-gradient-to-b from-[#D4AE57] to-transparent opacity-30"></div>
          <div className="absolute right-10 top-1/3 w-1 h-24 bg-gradient-to-b from-[#D4AE57] to-transparent opacity-30"></div>
          <div className="absolute left-1/4 bottom-20 w-16 h-1 bg-gradient-to-r from-[#D4AE57] to-transparent opacity-30"></div>
          <div className="absolute right-1/4 bottom-32 w-12 h-1 bg-gradient-to-l from-[#D4AE57] to-transparent opacity-30"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <div className="mb-8">
            <div className="inline-block px-6 py-2 rounded-full bg-[#C71C27]/20 border border-[#D4AE57]/30 backdrop-blur-sm mb-6">
              <span className="text-[#D4AE57] text-sm font-semibold tracking-widest uppercase">
                Café Zeus
              </span>
            </div>
            
            <h1 className="page-title text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              {getTranslation('gallery', currentLanguage)}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
              {getTranslation('galleryDescription', currentLanguage)}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block px-6 py-2 rounded-full bg-[#C71C27]/10 border border-[#D4AE57]/30 mb-6">
              <span className="text-[#C71C27] text-sm font-semibold tracking-widest uppercase">
                Nossa Coleção Visual
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Momentos Zeus
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma jornada visual através da experiência premium do Café Zeus
            </p>
          </div>

          <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaItems.map((item, index) => (
              <div
                key={item.id}
                className="gallery-item group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white transform hover:-translate-y-2"
                onClick={() => openModal(item)}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white font-bold text-xl drop-shadow-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Clique para ampliar
                      </p>
                    </div>
                    <div className="absolute top-6 right-6">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <ImageIcon className="text-white w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Card number indicator */}
                <div className="absolute top-4 left-4 w-8 h-8 bg-[#D4AE57] rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative z-10 max-w-6xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-gray-50 to-white">
              <h3 className="text-2xl font-bold text-gray-800">
                {selectedMedia.title}
              </h3>
              <button
                onClick={closeModal}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <img
                src={selectedMedia.src}
                alt={selectedMedia.alt}
                className="w-full h-auto max-h-[75vh] object-contain mx-auto rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galeria;