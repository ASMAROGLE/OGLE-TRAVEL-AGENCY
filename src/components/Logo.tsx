/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'color' | 'mono';
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = 'color' }) => {
  const orange = variant === 'color' ? '#f97316' : '#94a3b8';
  const blue = variant === 'color' ? '#1e3a8a' : '#64748b';

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className="flex items-center gap-1">
        {/* The Stylized O Icon */}
        <div className="relative w-12 h-12">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Orange Circle Parts */}
            <path 
              d="M 50 10 A 40 40 0 0 1 90 50 L 75 50 A 25 25 0 0 0 50 25 Z" 
              fill={orange} 
            />
            <path 
              d="M 90 50 A 40 40 0 0 1 50 90 L 50 75 A 25 25 0 0 0 75 50 Z" 
              fill={orange} 
            />
            <path 
              d="M 50 90 A 40 40 0 0 1 10 50 L 25 50 A 25 25 0 0 0 50 75 Z" 
              fill={orange} 
            />
            {/* Blue Swooshes */}
            <path 
              d="M 5 45 Q 30 40 60 45 L 65 35 Q 30 30 0 35 Z" 
              fill={blue} 
              transform="rotate(-15 50 50)"
            />
            <path 
              d="M 5 65 Q 35 60 75 65 L 80 55 Q 35 50 0 55 Z" 
              fill={blue}
              transform="rotate(-10 50 50)"
            />
          </svg>
        </div>
        
        {/* "gle" Text */}
        <span className="text-4xl font-extrabold tracking-tighter" style={{ color: orange }}>
          gle
        </span>
      </div>
      
      {/* "TRAVEL AGENCY" text */}
      <div className="text-[10px] font-black tracking-[0.2em] mt-[-4px]" style={{ color: blue }}>
        TRAVEL AGENCY
      </div>
    </div>
  );
};
