import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';

const AudioButton = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const { currentLanguage } = useLanguage();


  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Main Audio Button */}
      <button
        onClick={togglePlay}
        className="bg-gradient-to-r from-[#C71C27] to-red-600 hover:from-red-600 hover:to-[#C71C27] text-white p-4 rounded-full shadow-2xl hover:shadow-[#C71C27]/50 transition-all duration-300"
        aria-label="Player de áudio"
      >
        {isPlaying ? (
          <Pause size={28} />
        ) : (
          <Play size={28} className="ml-1" />
        )}
      </button>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/WhatsApp Audio 2025-08-07 at 16.37.56.mpeg"
        preload="metadata"
        loop
      />
    </div>
  );
};

export default AudioButton;