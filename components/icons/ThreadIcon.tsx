
import React from 'react';

export const ThreadIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M6 3v12"></path>
    <path d="M18 9v12"></path>
    <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2"></path>
    <path d="M18 21h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-2"></path>
    <path d="M12 3v18"></path>
  </svg>
);
