import React from 'react';

interface SpiralArrowProps {
  className?: string;
  color?: string;
}

export const SpiralArrow: React.FC<SpiralArrowProps> = ({ className = '', color }) => {
  return (
    <svg
      viewBox="0 0 150 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Rich Earlynix Radiant Sunset Gradient */}
        <linearGradient
          id="hero-spiral-gradient"
          x1="18"
          y1="18"
          x2="85"
          y2="195"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EA5A18" />
          <stop offset="45%" stopColor="#F47A38" />
          <stop offset="85%" stopColor="#FF8533" />
          <stop offset="100%" stopColor="#FFA048" />
        </linearGradient>

        {/* Soft Luminous Drop Shadow */}
        <filter id="hero-spiral-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#F47A38" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Smooth Hand-Drawn Cursive Spiral Loop */}
      <path
        d="M 18 20
           C 55 8, 110 15, 126 50
           C 138 82, 115 115, 82 112
           C 50 110, 42 78, 70 62
           C 100 48, 138 80, 130 128
           C 124 162, 95 182, 70 194"
        fill="none"
        stroke={color || 'url(#hero-spiral-gradient)'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#hero-spiral-glow)"
        style={{
          stroke: color || 'url(#hero-spiral-gradient)',
          color: '#F47A38',
        }}
      />

      {/* Solid Precision Arrowhead pointing down to Dashboard Preview */}
      <path
        d="M 54 186 L 71 195 L 78 178 Z"
        fill={color || 'url(#hero-spiral-gradient)'}
        stroke={color || 'url(#hero-spiral-gradient)'}
        strokeWidth="1.2"
        strokeLinejoin="round"
        filter="url(#hero-spiral-glow)"
        style={{
          fill: color || 'url(#hero-spiral-gradient)',
          color: '#F47A38',
        }}
      />
    </svg>
  );
};
