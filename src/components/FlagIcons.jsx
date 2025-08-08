import React from 'react';

// Componente para bandeira do Brasil
export const BrazilFlag = ({ className = "w-6 h-4" }) => (
  <svg className={className} viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#009739"/>
    <path d="M12 2L22 8L12 14L2 8L12 2Z" fill="#FEDD00"/>
    <circle cx="12" cy="8" r="3.5" fill="#012169"/>
    <path d="M9 6.5C9 6.5 10.5 7.5 12 7.5C13.5 7.5 15 6.5 15 6.5" stroke="white" strokeWidth="0.5" fill="none"/>
    <path d="M9.5 9C9.5 9 10.5 8.5 12 8.5C13.5 8.5 14.5 9 14.5 9" stroke="white" strokeWidth="0.5" fill="none"/>
  </svg>
);

// Componente para bandeira dos Estados Unidos
export const USAFlag = ({ className = "w-6 h-4" }) => (
  <svg className={className} viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#B22234"/>
    <rect width="24" height="1.23" y="1.23" fill="white"/>
    <rect width="24" height="1.23" y="3.69" fill="white"/>
    <rect width="24" height="1.23" y="6.15" fill="white"/>
    <rect width="24" height="1.23" y="8.62" fill="white"/>
    <rect width="24" height="1.23" y="11.08" fill="white"/>
    <rect width="24" height="1.23" y="13.54" fill="white"/>
    <rect width="9.6" height="8.62" fill="#3C3B6E"/>
    {/* Simplified stars representation */}
    <g fill="white">
      <circle cx="1.2" cy="1" r="0.3"/>
      <circle cx="2.4" cy="1" r="0.3"/>
      <circle cx="3.6" cy="1" r="0.3"/>
      <circle cx="4.8" cy="1" r="0.3"/>
      <circle cx="6" cy="1" r="0.3"/>
      <circle cx="7.2" cy="1" r="0.3"/>
      <circle cx="8.4" cy="1" r="0.3"/>
      <circle cx="1.8" cy="2" r="0.3"/>
      <circle cx="3" cy="2" r="0.3"/>
      <circle cx="4.2" cy="2" r="0.3"/>
      <circle cx="5.4" cy="2" r="0.3"/>
      <circle cx="6.6" cy="2" r="0.3"/>
      <circle cx="7.8" cy="2" r="0.3"/>
    </g>
  </svg>
);

// Componente para bandeira da China
export const ChinaFlag = ({ className = "w-6 h-4" }) => (
  <svg className={className} viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#DE2910"/>
    <g fill="#FFDE00">
      {/* Main star */}
      <path d="M4 3L4.5 4.5L6 4L5 5L5.5 6.5L4 5.5L2.5 6.5L3 5L2 4L3.5 4.5L4 3Z"/>
      {/* Four smaller stars */}
      <path d="M8 2L8.2 2.6L8.8 2.4L8.4 3L8.6 3.6L8 3.2L7.4 3.6L7.6 3L7.2 2.4L7.8 2.6L8 2Z"/>
      <path d="M9 4L9.2 4.6L9.8 4.4L9.4 5L9.6 5.6L9 5.2L8.4 5.6L8.6 5L8.2 4.4L8.8 4.6L9 4Z"/>
      <path d="M9 6L9.2 6.6L9.8 6.4L9.4 7L9.6 7.6L9 7.2L8.4 7.6L8.6 7L8.2 6.4L8.8 6.6L9 6Z"/>
      <path d="M8 8L8.2 8.6L8.8 8.4L8.4 9L8.6 9.6L8 9.2L7.4 9.6L7.6 9L7.2 8.4L7.8 8.6L8 8Z"/>
    </g>
  </svg>
);

// Componente para bandeira da Arábia Saudita
export const SaudiArabiaFlag = ({ className = "w-6 h-4" }) => (
  <svg className={className} viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#006C35"/>
    <g fill="white">
      {/* Simplified Arabic text and sword representation */}
      <rect x="4" y="6" width="8" height="1" rx="0.5"/>
      <rect x="4" y="8" width="6" height="1" rx="0.5"/>
      <rect x="4" y="10" width="7" height="1" rx="0.5"/>
      {/* Sword */}
      <rect x="14" y="7" width="6" height="0.5"/>
      <rect x="19.5" y="6.5" width="1" height="1.5"/>
      <rect x="13.5" y="7.2" width="1" height="0.6"/>
    </g>
  </svg>
);

// Componente para bandeira dos Emirados Árabes Unidos
export const UAEFlag = ({ className = "w-6 h-4" }) => (
  <svg className={className} viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" fill="#00732F"/>
    <rect width="24" height="5.33" y="5.33" fill="white"/>
    <rect width="24" height="5.33" y="10.67" fill="#000000"/>
    <rect width="8" height="16" fill="#FF0000"/>
  </svg>
);

// Componente wrapper para facilitar o uso
export const FlagIcon = ({ country, className }) => {
  switch (country) {
    case 'BR':
      return <BrazilFlag className={className} />;
    case 'US':
      return <USAFlag className={className} />;
    case 'CN':
      return <ChinaFlag className={className} />;
    case 'SA':
      return <SaudiArabiaFlag className={className} />;
    case 'AE':
      return <UAEFlag className={className} />;
    default:
      return null;
  }
};

export default FlagIcon;