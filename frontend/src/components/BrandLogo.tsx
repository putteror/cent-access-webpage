import React from 'react';

interface BrandLogoProps {
  variant?: 'nav' | 'hero' | 'footer';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'nav', className = '' }) => {
  if (variant === 'footer') {
    return (
      <svg width="20" height="20" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
        <rect x="95" y="45" width="106" height="106" rx="13" transform="rotate(45 95 45)" fill="#22D3EE" />
        <rect x="145" y="45" width="106" height="106" rx="13" transform="rotate(45 145 45)" fill="#2563EB" />
        <rect x="120" y="37" width="117" height="117" rx="14" transform="rotate(45 120 37)" fill="#FFFFFF" fillOpacity="0.24" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
      </svg>
    );
  }

  const prefix = variant === 'hero' ? 'hero' : 'nav';
  const sizeClass = variant === 'hero' ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-[34px] h-[34px]';

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CENT ACCESS Logo"
      className={`${sizeClass} ${className}`}
    >
      <defs>
        <filter id={`${prefix}AmbientGlow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy={variant === 'hero' ? 8 : 6}
            stdDeviation={variant === 'hero' ? 10 : 7}
            floodColor="#0EA5E9"
            floodOpacity={variant === 'hero' ? 0.38 : 0.28}
          />
        </filter>
        {variant === 'hero' && (
          <filter id="heroEdgeSparkle" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
        <linearGradient id={`${prefix}CyanWing`} x1="30" y1="80" x2="145" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${prefix}BlueWing`} x1="95" y1="75" x2="210" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${prefix}GlassSurface`} x1="65" y1="55" x2="175" y2="185" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.46" />
          <stop offset="40%" stopColor="#BAE6FD" stopOpacity="0.18" />
          {variant === 'hero' && <stop offset="75%" stopColor="#0284C7" stopOpacity="0.06" />}
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id={`${prefix}DiagonalSheen`} x1="55" y1="60" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
          {variant === 'hero' && <stop offset="65%" stopColor="#E0F2FE" stopOpacity="0.16" />}
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
        </linearGradient>
        {variant === 'hero' && (
          <linearGradient id="heroGlassBorderRim" x1="60" y1="50" x2="180" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="30%" stopColor="#BAE6FD" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
          </linearGradient>
        )}
      </defs>
      <g filter={`url(#${prefix}AmbientGlow)`}>
        <rect x="95" y="45" width="106" height="106" rx="13" transform="rotate(45 95 45)" fill={`url(#${prefix}CyanWing)`} />
        <rect x="145" y="45" width="106" height="106" rx="13" transform="rotate(45 145 45)" fill={`url(#${prefix}BlueWing)`} />
        <rect
          x="120"
          y="37"
          width="117"
          height="117"
          rx="14"
          transform="rotate(45 120 37)"
          fill={`url(#${prefix}GlassSurface)`}
          stroke={variant === 'hero' ? 'url(#heroGlassBorderRim)' : '#FFFFFF'}
          strokeOpacity={variant === 'hero' ? 1 : 0.68}
          strokeWidth="1.8"
        />
        <path
          d="M113 45 C117 41, 123 41, 127 45 L154 72 L94 176 L51 133 C47 129, 47 123, 51 119 Z"
          fill={`url(#${prefix}DiagonalSheen)`}
        />
        <g filter={variant === 'hero' ? 'url(#heroEdgeSparkle)' : undefined}>
          <ellipse cx="81" cy="83" rx="14" ry="1.8" transform="rotate(-45 81 83)" fill="#FFFFFF" fillOpacity="0.9" />
          <ellipse cx="159" cy="157" rx="15" ry="1.8" transform="rotate(-45 159 157)" fill="#FFFFFF" fillOpacity="0.95" />
        </g>
      </g>
    </svg>
  );
};
