
import React from 'react';

export const GavelIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5m-6-15l7.5 7.5-7.5 7.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.362 5.253a4.5 4.5 0 015.036-.289l7.373 4.314a1.5 1.5 0 010 2.644l-7.373 4.314a4.5 4.5 0 01-5.037-.289" transform="rotate(30, 12, 12)" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75l-3.75-2.146M12 21.75l3.75-2.146M12 2.25L15.75 4.396M12 2.25L8.25 4.396" transform="rotate(30, 12, 12)"/>
    <path d="M15 9.75v4.5" transform="rotate(30, 12, 12)" />
  </svg>
);

export const ScalesUpIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18l-4 4m4-4l4 4M4 12h16" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12l-3 4h6l-3-4zM18 12l-3 4h6l-3-4z" transform="translate(0 -2)" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5l4 2.5" />
  </svg>
);

export const ScalesDownIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18l-4 4m4-4l4 4M4 12h16" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12l-3 4h6l-3-4zM18 12l-3 4h6l-3-4z" transform="translate(0 2)" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5l-4 2.5" />
  </svg>
);
