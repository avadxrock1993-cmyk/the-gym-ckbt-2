import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={className}>
    <defs>
      <linearGradient id="gradShield" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#0f172a', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#334155', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    {/* Shield Background */}
    <path fill="url(#gradShield)" d="M50 5 L90 20 V55 C90 80 50 95 50 95 C50 95 10 80 10 55 V20 L50 5Z" />
    
    {/* Inner Outline */}
    <path fill="none" stroke="#2dd4bf" strokeWidth="3" d="M50 12 L82 24 V55 C82 74 50 86 50 86 C50 86 18 74 18 55 V24 L50 12Z" />
    
    {/* Dumbbell Icon */}
    <rect x="25" y="45" width="50" height="10" rx="2" fill="#e2e8f0" />
    <rect x="20" y="40" width="8" height="20" rx="1" fill="#2dd4bf" />
    <rect x="72" y="40" width="8" height="20" rx="1" fill="#2dd4bf" />
    
    {/* Text */}
    <text x="50" y="75" fontFamily="sans-serif" fontSize="14" fontWeight="900" fill="white" textAnchor="middle" letterSpacing="2">CKBT</text>
  </svg>
);
