import React from 'react';
import { cn } from '@/lib/utils';

export interface FloatingStartup {
  id: string;
  name: string;
  category: string;
  hiringTag?: string;
  // Positioning
  left?: string;
  right?: string;
  top: string;
  pixelSize: number; // Exact pixel dimension (width & height)
  rotation: number; // Degrees of rotation
  blurPx: number; // Blur in pixels (0 for in-focus, 1.5 for midground, 3+ for bokeh background)
  opacity: number; // 0.4 to 1.0
  animation: 'animate-hero-float-1' | 'animate-hero-float-2' | 'animate-hero-float-3' | 'animate-hero-float-4';
  animationDelay: string;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  icon: React.ReactNode;
}

export const FloatingStartupLogos: React.FC = () => {
  const startups: FloatingStartup[] = [
    // =========================================================================
    // 1. LEFT FLANK (Upper, Mid & Lower Left)
    // =========================================================================
    {
      id: 'linear',
      name: 'Linear',
      category: 'Issue Tracking & Sync',
      hiringTag: 'Series B • Active Signals',
      left: '6%',
      top: '7%',
      pixelSize: 50,
      rotation: -8,
      blurPx: 2.5, // Atmospheric blur
      opacity: 0.9,
      animation: 'animate-hero-float-2',
      animationDelay: '-1.5s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-[#5E6AD2] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M14.5 51.5C22.8 32.5 39.5 17.5 60 12.5c5.3-1.3 9 3.5 6.5 8.2-18 34-40 54.5-52 49.3-3-1.3-4.5-5-2-10z" opacity=".25" />
            <path d="M22 66.5C12.5 54 11 36.5 17 22.5c1.8-4.2 7-5.5 10.2-2.3l49.5 49.5c3.2 3.2 1.9 8.4-2.3 10.2-14 6-31.5 4.5-44-5L22 66.5zm55.5-22L36 3.5c-3-3-8.2-1.8-10 2.2-4.5 10-5.5 22-2.5 33.5l42 42c11.5 3 23.5 2 33.5-2.5 4-1.8 5.2-7 2.2-10L77.5 44.5z" />
          </svg>
        </div>
      ),
    },
    {
      id: 'notion',
      name: 'Notion',
      category: 'Connected Workspace',
      hiringTag: 'High Interest',
      left: '2%',
      top: '23%',
      pixelSize: 44,
      rotation: 5,
      blurPx: 3, // Atmospheric blur
      opacity: 0.85,
      animation: 'animate-hero-float-1',
      animationDelay: '0s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-2 border border-gray-200 shadow-md">
          <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
            <path d="M19.8 19.3L77 15.1c3.1-.2 4 1.7 3.5 4.8l-7.3 58.7c-.5 3.9-2.7 5.2-6.5 5.5l-57.5 3.5c-3.8.2-5.4-1.5-4.8-5.7l7.3-61c.6-4.2 3-5.7 8.3-6.6zm3.3 12.3v45.2c0 2.3 1.2 3.4 3.7 3.2l6.2-.4V40.1l20.4 38.6 10.3-.6V32.3l-5.6.3v36.6L36.3 31.4l-9.5.6c-2.4.1-3.7 1.2-3.7 3.5v-3.9z" />
          </svg>
        </div>
      ),
    },
    {
      id: 'cursor',
      name: 'Cursor',
      category: 'AI-First Code Editor',
      hiringTag: 'Anysphere • Rapid Scaling',
      left: '11%',
      top: '33%',
      pixelSize: 52,
      rotation: 9,
      blurPx: 2.5, // Atmospheric blur
      opacity: 0.9,
      animation: 'animate-hero-float-3',
      animationDelay: '-2.5s',
      icon: (
        <div className="w-full h-full bg-[#18181B] rounded-2xl flex items-center justify-center p-2.5 shadow-xl border border-white/20">
          {/* Isometric 3D Cursor Cube */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Top Face */}
            <polygon points="50,18 80,34 50,50 20,34" fill="#FFFFFF" />
            {/* Left Face */}
            <polygon points="20,34 50,50 50,82 20,66" fill="#A1A1AA" />
            {/* Right Face */}
            <polygon points="50,50 80,34 80,66 50,82" fill="#71717A" />
            {/* Inner Glow / Point */}
            <polygon points="50,42 66,34 50,50 34,42" fill="#3B82F6" opacity=".8" />
          </svg>
        </div>
      ),
    },
    {
      id: 'wispr-flow',
      name: 'Wispr Flow',
      category: 'Voice Dictation AI',
      hiringTag: 'Whisperflow • Early Hiring Signals',
      left: '3%',
      top: '51%',
      pixelSize: 48,
      rotation: -10,
      blurPx: 2.8, // Atmospheric blur
      opacity: 0.9,
      animation: 'animate-hero-float-4',
      animationDelay: '-1.8s',
      icon: (
        <div className="w-full h-full bg-gradient-to-br from-[#2D1B69] to-[#160E36] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-[#A855F7]/30">
          {/* Wispr Flow Sound Waveform Ribbon */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M18 50c8-20 16-20 24 0s16 20 24 0 16-20 20-5"
              fill="none"
              stroke="#A855F7"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M14 55c8-14 16-14 24 0s16 14 24 0 16-14 24-2"
              fill="none"
              stroke="#EC4899"
              strokeWidth="5"
              strokeLinecap="round"
              opacity=".8"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 'uber',
      name: 'Uber',
      category: 'Global Mobility & Tech',
      hiringTag: 'Bengaluru Tech Center • Hiring',
      left: '9%',
      top: '70%',
      pixelSize: 44,
      rotation: 6,
      blurPx: 1.2, // Subtle midground depth
      opacity: 0.85,
      animation: 'animate-hero-float-1',
      animationDelay: '-3.2s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-black rounded-xl flex items-center justify-center p-2 border border-white/20 shadow-md">
          <span className="text-white font-extrabold tracking-tight text-xs font-sans">
            Uber
          </span>
        </div>
      ),
    },
    {
      id: 'anthropic',
      name: 'Anthropic (Claude)',
      category: 'Frontier AI Research',
      hiringTag: 'Claude 3.5 & Systems',
      left: '1%',
      top: '80%',
      pixelSize: 36,
      rotation: -14,
      blurPx: 3, // Bokeh blur effect in deep background
      opacity: 0.55,
      animation: 'animate-hero-float-3',
      animationDelay: '-2s',
      hideOnMobile: true,
      hideOnTablet: true,
      icon: (
        <div className="w-full h-full bg-[#CC785C] rounded-xl flex items-center justify-center p-2 shadow border border-white/20">
          {/* Claude Asterisk / Star */}
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <polygon points="50,10 62,38 90,50 62,62 50,90 38,62 10,50 38,38" />
          </svg>
        </div>
      ),
    },
    {
      id: 'loom',
      name: 'Loom',
      category: 'Async Video Platform',
      hiringTag: 'Atlassian Ecosystem',
      left: '15%',
      top: '83%',
      pixelSize: 38,
      rotation: -12,
      blurPx: 2.5, // Bokeh blur effect
      opacity: 0.6,
      animation: 'animate-hero-float-2',
      animationDelay: '-4s',
      hideOnMobile: true,
      hideOnTablet: true,
      icon: (
        <div className="w-full h-full bg-[#625DF5] rounded-xl flex items-center justify-center p-2 shadow border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <circle cx="50" cy="50" r="16" />
            <path d="M50 20c-4 8 2 16 2 16s8-6 8-12c0-8-10-8-10-4zm26 15c-8 0-11 10-11 10s10 3 14 0c7-5 2-12-3-10zm4 30c-4-8-14-3-14-3s2 10 7 12c7 2 11-5 7-9zm-26 15c4-8-2-16-2-16s-8 6-8 12c0 8 10 8 10 4zm-26-15c8 0 11-10 11-10s-10-3-14 0c-7 5-2 12 3 10zm-4-30c4 8 14 3 14 3s-2-10-7-12c-7-2-11 5-7 9z" />
          </svg>
        </div>
      ),
    },

    // =========================================================================
    // 2. TOP PERIMETER (Gentle Floating Stars)
    // =========================================================================
    {
      id: 'emergent',
      name: 'Emergent',
      category: 'Emergent AI & Collective Intelligence',
      hiringTag: 'Cutting-Edge AI Research',
      left: '22%',
      top: '2.5%',
      pixelSize: 42,
      rotation: 6,
      blurPx: 1.2, // Subtle midground focus
      opacity: 0.8,
      animation: 'animate-hero-float-4',
      animationDelay: '-3s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-[#0F172A] rounded-xl flex items-center justify-center p-2 shadow border border-[#06B6D4]/40">
          {/* Emergent Neural Node Cluster */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="12" fill="#06B6D4" />
            <circle cx="30" cy="30" r="7" fill="#8B5CF6" />
            <circle cx="70" cy="30" r="7" fill="#8B5CF6" />
            <circle cx="30" cy="70" r="7" fill="#8B5CF6" />
            <circle cx="70" cy="70" r="7" fill="#8B5CF6" />
            <line x1="50" y1="50" x2="30" y2="30" stroke="#06B6D4" strokeWidth="3" opacity=".6" />
            <line x1="50" y1="50" x2="70" y2="30" stroke="#06B6D4" strokeWidth="3" opacity=".6" />
            <line x1="50" y1="50" x2="30" y2="70" stroke="#06B6D4" strokeWidth="3" opacity=".6" />
            <line x1="50" y1="50" x2="70" y2="70" stroke="#06B6D4" strokeWidth="3" opacity=".6" />
          </svg>
        </div>
      ),
    },
    {
      id: 'openai',
      name: 'OpenAI',
      category: 'AGI Research & APIs',
      hiringTag: 'Developer Ecosystem',
      right: '23%',
      top: '2%',
      pixelSize: 36,
      rotation: 10,
      blurPx: 2.8, // Bokeh blur effect
      opacity: 0.6,
      animation: 'animate-hero-float-1',
      animationDelay: '-2.2s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-[#10A37F] rounded-xl flex items-center justify-center p-2 shadow border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M85 45c-1-8-6-14-14-17V17a18 18 0 0 0-25-11L33 13a18 18 0 0 0-9 15v8c-7 2-12 8-14 16a18 18 0 0 0 5 18l-8 5a18 18 0 0 0 9 32l13-7a18 18 0 0 0 9 0v8a18 18 0 0 0 25 11l13-7a18 18 0 0 0 9-15v-8c7-2 12-8 14-16a18 18 0 0 0-5-18l8-5a18 18 0 0 0-9-15zM50 63a13 13 0 1 1 0-26 13 13 0 0 1 0 26z" opacity=".9" />
          </svg>
        </div>
      ),
    },

    // =========================================================================
    // 3. RIGHT FLANK (Upper, Mid & Lower Right)
    // =========================================================================
    {
      id: 'supabase',
      name: 'Supabase',
      category: 'Open Source Backend',
      hiringTag: 'PostgreSQL • Hiring Signals',
      right: '6%',
      top: '6%',
      pixelSize: 52,
      rotation: 8,
      blurPx: 2.5, // Atmospheric blur
      opacity: 0.9,
      animation: 'animate-hero-float-3',
      animationDelay: '-2.5s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-[#1C2B24] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-[#3ECF8E]/40">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#3ECF8E]">
            <path d="M54.5 94.6c-2.4 3-7.2 1.3-7.2-2.6V56.3H11.5c-4 0-6.2-4.7-3.5-7.7L45.5 5.4c2.4-3 7.2-1.3 7.2 2.6v35.7h35.8c4 0 6.2 4.7 3.5 7.7L54.5 94.6z" />
          </svg>
        </div>
      ),
    },
    {
      id: 'vercel',
      name: 'Vercel',
      category: 'Frontend Cloud & Next.js',
      hiringTag: 'Edge Infrastructure',
      right: '11%',
      top: '26%',
      pixelSize: 50,
      rotation: -6,
      blurPx: 2.5, // Atmospheric blur
      opacity: 0.95,
      animation: 'animate-hero-float-2',
      animationDelay: '-1s',
      icon: (
        <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center p-3 shadow-xl border border-white/20">
          <svg viewBox="0 0 115 100" className="w-full h-full fill-white">
            <path d="M57.5 0L115 100H0L57.5 0z" />
          </svg>
        </div>
      ),
    },
    {
      id: 'perplexity',
      name: 'Perplexity AI',
      category: 'Conversational Search',
      hiringTag: 'Unicorn • Fast Growth',
      right: '2%',
      top: '30%',
      pixelSize: 42,
      rotation: -5,
      blurPx: 3, // Atmospheric blur
      opacity: 0.85,
      animation: 'animate-hero-float-1',
      animationDelay: '-3.8s',
      icon: (
        <div className="w-full h-full bg-[#19232D] rounded-xl flex items-center justify-center p-2.5 shadow-md border border-[#20B2AA]/30">
          {/* Perplexity Star Braid */}
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#20B2AA]">
            <rect x="44" y="15" width="12" height="70" rx="4" />
            <rect x="15" y="44" width="70" height="12" rx="4" />
            <rect x="25" y="25" width="50" height="50" rx="8" fill="none" stroke="#20B2AA" strokeWidth="6" />
          </svg>
        </div>
      ),
    },
    {
      id: 'stripe',
      name: 'Stripe',
      category: 'Economic Infrastructure',
      hiringTag: 'Global Payments Stack',
      right: '5%',
      top: '52%',
      pixelSize: 48,
      rotation: 5,
      blurPx: 2.8, // Atmospheric blur
      opacity: 0.9,
      animation: 'animate-hero-float-4',
      animationDelay: '-1.5s',
      icon: (
        <div className="w-full h-full bg-[#635BFF] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-white/20">
          <span className="font-extrabold text-white text-2xl tracking-tight font-sans">
            S
          </span>
        </div>
      ),
    },
    {
      id: 'figma',
      name: 'Figma',
      category: 'Collaborative Interface Design',
      hiringTag: 'Canvas & WebGL Engine',
      right: '11%',
      top: '70%',
      pixelSize: 42,
      rotation: -7,
      blurPx: 1.4, // Subtle midground blur
      opacity: 0.85,
      animation: 'animate-hero-float-3',
      animationDelay: '-3.4s',
      hideOnMobile: true,
      icon: (
        <div className="w-full h-full bg-[#1E1E1E] rounded-xl flex items-center justify-center p-2 shadow border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M35 15h30c8.3 0 15 6.7 15 15s-6.7 15-15 15H35V15z" fill="#FF7262" />
            <path d="M35 15c-8.3 0-15 6.7-15 15s6.7 15 15 15h15V15H35z" fill="#F24E1E" />
            <path d="M35 45c-8.3 0-15 6.7-15 15s6.7 15 15 15h15V45H35z" fill="#A259FF" />
            <path d="M35 75c-8.3 0-15-6.7-15-15s6.7-15 15-15v30z" fill="#0ACF83" />
            <circle cx="65" cy="60" r="15" fill="#1ABCFE" />
          </svg>
        </div>
      ),
    },
    {
      id: 'raycast',
      name: 'Raycast',
      category: 'Developer Launcher',
      hiringTag: 'Extensions & Mac API',
      right: '2%',
      top: '78%',
      pixelSize: 36,
      rotation: 14,
      blurPx: 3, // Bokeh blur effect in deep background
      opacity: 0.55,
      animation: 'animate-hero-float-1',
      animationDelay: '-2.8s',
      hideOnMobile: true,
      hideOnTablet: true,
      icon: (
        <div className="w-full h-full bg-[#E84141] rounded-xl flex items-center justify-center p-2 shadow border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M50 15L25 50h22l-6 35 34-45H53l7-25z" />
          </svg>
        </div>
      ),
    },
    {
      id: 'postman',
      name: 'Postman',
      category: 'API Development Platform',
      hiringTag: 'Bengaluru Tech • SDE-1',
      right: '15%',
      top: '82%',
      pixelSize: 40,
      rotation: 8,
      blurPx: 2, // Soft bokeh blur in mid-background
      opacity: 0.7,
      animation: 'animate-hero-float-2',
      animationDelay: '-1.2s',
      hideOnMobile: true,
      hideOnTablet: true,
      icon: (
        <div className="w-full h-full bg-[#FF6C37] rounded-xl flex items-center justify-center p-2 shadow border border-white/30">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <circle cx="50" cy="50" r="38" opacity=".2" />
            <path d="M72 32l-44 14 18 8 26-22z" />
            <path d="M46 54l-6 18 10-10 14-8-18 0z" opacity=".8" />
            <circle cx="34" cy="40" r="5" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[680px] sm:h-[720px] lg:h-[780px] overflow-hidden select-none z-0 hidden sm:block"
      aria-hidden="true"
    >
      {startups.map((item) => (
        <div
          key={item.id}
          style={{
            left: item.left,
            right: item.right,
            top: item.top,
            width: `${item.pixelSize}px`,
            height: `${item.pixelSize}px`,
            animationDelay: item.animationDelay,
          }}
          className={cn(
            'absolute transition-transform duration-300 ease-out pointer-events-none',
            item.animation,
            item.hideOnMobile && 'hidden sm:block',
            item.hideOnTablet && 'sm:hidden lg:block'
          )}
        >
          {/* Tile with exact rotation and permanent depth-of-field blur */}
          <div
            style={{
              filter: item.blurPx > 0 ? `blur(${item.blurPx}px)` : undefined,
              transform: `rotate(${item.rotation}deg)`,
              opacity: item.opacity,
            }}
            className="w-full h-full select-none"
          >
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Mobile Startup Logos Arc
 * Displays an arched row of startup logos with depth-of-field blur on mobile screens,
 * matching the approved design layout directly above the founding cohort badge.
 */
export const MobileStartupLogosArc: React.FC = () => {
  return (
    <div
      className="flex sm:hidden items-end justify-center -space-x-1 pt-1 pb-1 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* 1. Far Left: Perplexity AI (Small, Bokeh Blur, Tilted) */}
      <div
        style={{
          width: '32px',
          height: '32px',
          filter: 'blur(2.8px)',
          transform: 'translateY(13px) rotate(-13deg)',
          opacity: 0.65,
        }}
        className="shrink-0 transition-transform animate-hero-float-1"
      >
        <div className="w-full h-full bg-[#191A1E] rounded-xl flex items-center justify-center p-1.5 shadow-sm border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#20B8CD]">
            <path d="M50 20v20m0 20v20M20 50h20m20 0h20" stroke="#20B8CD" strokeWidth="8" strokeLinecap="round" />
            <circle cx="50" cy="50" r="14" fill="#20B8CD" />
          </svg>
        </div>
      </div>

      {/* 2. Mid Left: Notion (Medium, Soft Blur, Tilted) */}
      <div
        style={{
          width: '38px',
          height: '38px',
          filter: 'blur(1.4px)',
          transform: 'translateY(6px) rotate(-7deg)',
          opacity: 0.85,
        }}
        className="shrink-0 transition-transform animate-hero-float-2"
      >
        <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-1.5 border border-gray-200 shadow-md">
          <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
            <path d="M19.8 19.3L77 15.1c3.1-.2 4 1.7 3.5 4.8l-7.3 58.7c-.5 3.9-2.7 5.2-6.5 5.5l-57.5 3.5c-3.8.2-5.4-1.5-4.8-5.7l7.3-61c.6-4.2 3-5.7 8.3-6.6zm3.3 12.3v45.2c0 2.3 1.2 3.4 3.7 3.2l6.2-.4V40.1l20.4 38.6 10.3-.6V32.3l-5.6.3v36.6L36.3 31.4l-9.5.6c-2.4.1-3.7 1.2-3.7 3.5v-3.9z" />
          </svg>
        </div>
      </div>

      {/* 3. Inner Left: Cursor 3D Isometric Cube (Sharp, Large) */}
      <div
        style={{
          width: '44px',
          height: '44px',
          transform: 'translateY(1.5px) rotate(-3deg)',
          opacity: 0.98,
        }}
        className="shrink-0 transition-transform animate-hero-float-3"
      >
        <div className="w-full h-full bg-[#18181B] rounded-2xl flex items-center justify-center p-2 shadow-xl border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon points="50,18 80,34 50,50 20,34" fill="#FFFFFF" />
            <polygon points="20,34 50,50 50,82 20,66" fill="#A1A1AA" />
            <polygon points="50,50 80,34 80,66 50,82" fill="#71717A" />
            <polygon points="50,42 66,34 50,50 34,42" fill="#3B82F6" opacity=".8" />
          </svg>
        </div>
      </div>

      {/* 4. Center Apex: Vibrant Purple App Icon (Sharp Focus, Largest) */}
      <div
        style={{
          width: '50px',
          height: '50px',
          transform: 'translateY(0px) rotate(0deg)',
          opacity: 1.0,
        }}
        className="shrink-0 transition-transform animate-hero-float-1 z-10"
      >
        <div className="w-full h-full bg-gradient-to-br from-[#6366F1] to-[#4F46E5] rounded-2xl flex items-center justify-center p-2.5 shadow-xl border border-white/30">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon points="24,34 76,24 76,66 24,76" fill="#FFFFFF" opacity="0.95" />
            <polygon points="24,34 50,29 50,71 24,76" fill="#E0E7FF" opacity="0.8" />
          </svg>
        </div>
      </div>

      {/* 5. Inner Right: Lime App Icon with Swoop (Sharp, Large) */}
      <div
        style={{
          width: '44px',
          height: '44px',
          transform: 'translateY(1.5px) rotate(3deg)',
          opacity: 0.98,
        }}
        className="shrink-0 transition-transform animate-hero-float-4"
      >
        <div className="w-full h-full bg-[#D4F237] rounded-2xl flex items-center justify-center p-2 shadow-lg border border-black/10">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#171B35]">
            <path d="M25 65 Q 45 70, 75 35 Q 75 55, 65 65 Z" />
            <rect x="35" y="66" width="30" height="6" rx="3" />
          </svg>
        </div>
      </div>

      {/* 6. Mid Right: Dark Circular Tile (Medium, Soft Blur, Tilted) */}
      <div
        style={{
          width: '38px',
          height: '38px',
          filter: 'blur(1.4px)',
          transform: 'translateY(6px) rotate(7deg)',
          opacity: 0.85,
        }}
        className="shrink-0 transition-transform animate-hero-float-2"
      >
        <div className="w-full h-full bg-[#18181B] rounded-2xl flex items-center justify-center p-1.5 shadow-md border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="32" fill="#2E2E32" />
            <path d="M28 50 L72 50 M34 40 L66 40 M34 60 L66 60 M40 30 L60 30 M40 70 L60 70" stroke="white" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* 7. Far Right: White Tile with Parallel Bars (Small, Bokeh Blur, Tilted) */}
      <div
        style={{
          width: '32px',
          height: '32px',
          filter: 'blur(2.8px)',
          transform: 'translateY(13px) rotate(13deg)',
          opacity: 0.65,
        }}
        className="shrink-0 transition-transform animate-hero-float-3"
      >
        <div className="w-full h-full bg-white rounded-xl flex items-center justify-center p-1.5 border border-gray-200 shadow-sm">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#171B35]">
            <rect x="30" y="25" width="14" height="50" rx="4" />
            <rect x="56" y="25" width="14" height="50" rx="4" />
          </svg>
        </div>
      </div>
    </div>
  );
};
