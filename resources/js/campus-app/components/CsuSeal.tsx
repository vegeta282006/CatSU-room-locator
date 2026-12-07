import React from 'react';
import csuLogoImg from '../assets/images/csu_logo.png';

interface CsuSealProps {
  className?: string;
}

export const CsuSeal: React.FC<CsuSealProps> = ({ className = 'w-12 h-12' }) => {
  return (
    <img
      src={csuLogoImg}
      alt="Catanduanes State University Logo"
      decoding="sync"
      loading="eager"
      style={{ imageRendering: '-webkit-optimize-contrast' }}
      className={`${className} object-contain rounded-full bg-white p-0.5`}
    />
  );
};

export const CsuPinMark: React.FC<{ className?: string }> = ({ className = 'w-44 h-56' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="1100 360 310 400"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          fill="#1D154D"
          fillRule="evenodd"
          d="M 1255 752 L 1368 586.2 A 137 137 0 1 0 1142 586.2 Z M 1255 693 L 1340.8 567.7 A 104 104 0 1 0 1169.2 567.7 Z"
        />
      </svg>
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[47%] aspect-square flex items-center justify-center">
        <CsuSeal className="w-full h-full" />
      </div>
    </div>
  );
};