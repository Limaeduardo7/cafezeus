import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      src: '/divad122_coffee_beans_in_advertising_quality_--ar_169_--v_7_9a8a5dd3-2df8-4eee-809a-58909cd1dbd4.png',
      alt: 'Café Zeus - Grãos Premium',
      type: 'image'
    },
    {
      src: '/sdfs.mp4',
      alt: 'Café Zeus - Preparo Premium',
      type: 'video'
    },
    {
      src: '/fragrant-coffee-beans-in-the-roaster-2023-11-27-05-11-15-utc.mp4',
      alt: 'Café Zeus - Café Gourmet Premium',
      type: 'video'
    },
    {
      src: '/Untitled design (1).mp4',
      alt: 'Café Zeus - Design Premium',
      type: 'video'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="absolute inset-0">
      {/* Background Media Slider */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {slide.type === 'video' ? (
            <video
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: "brightness(1.3) contrast(0.8) sepia(0.1) hue-rotate(10deg)"
              }}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onLoadStart={() => console.log('Video loading:', slide.src)}
              onError={(e) => console.error('Video error:', slide.src, e)}
            >
              {slide.src.endsWith('.mov') ? (
                <>
                  <source src={slide.src} type="video/quicktime" />
                  <source src={slide.src} type="video/mp4" />
                </>
              ) : (
                <source src={slide.src} type="video/mp4" />
              )}
              Seu navegador não suporta o elemento de vídeo.
            </video>
          ) : (
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
              style={{
                backgroundImage: `url('${slide.src}')`,
                filter: "brightness(1.3) contrast(0.8) sepia(0.1) hue-rotate(10deg)"
              }}
            />
          )}
        </div>
      ))}
      

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;