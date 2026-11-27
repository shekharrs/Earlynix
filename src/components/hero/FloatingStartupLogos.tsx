import React from 'react';
import { cn } from '@/lib/utils';

export interface FloatingStartup {
  name: string;
  category: string;
  hiringTag?: string;
  // Positioning in percentage
  left?: string;
  right?: string;
  top: string;
  size: 'sm' | 'md' | 'lg' | 'xl';
  animation: 'animate-hero-float-1' | 'animate-hero-float-2' | 'animate-hero-float-3' | 'animate-hero-float-4';
  animationDelay?: string;
  opacity?: string;
  blur?: string;
  visibility?: string; // Responsive visibility classes
  icon: React.ReactNode;
}

export const FloatingStartupLogos: React.FC = () => {
  const startups: FloatingStartup[] = [
    // ==========================================
    // 1. LEFT FLANK (UPPER & MID LEFT)
    // ==========================================
    {
      name: 'Notion',
      category: 'Workspace & Docs',
      hiringTag: 'High Interest',
      left: '3%',
      top: '18%',
      size: 'lg',
      animation: 'animate-hero-float-1',
      animationDelay: '0s',
      opacity: 'opacity-95',
      visibility: 'hidden sm:block',
      icon: (
        <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center p-2 border border-gray-200/80 shadow-md">
          <svg viewBox="0 0 100 100" className="w-full h-full text-black fill-current">
            <path d="M6.6 15.6c4.6 3.6 6.3 3.5 15.2 2.9l57.7-4.2c2.1-.2 0-2.1-.4-2.4L73 7.5C69.6 4.9 65.6 3 60.8 3.3L12.5 6.8c-4.2.3-5.9 2.5-5.9 8.8zm18 72.8c0 2.7 1.3 4.2 4.6 4l57.2-3.4c3.4-.2 3.8-2.5 3.8-5.3V32.9c0-2.7-1.3-3.8-3.8-3.6l-57.2 3.4c-3.4.2-4.6 1.7-4.6 4.4v51.7z" opacity=".1" />
            <path d="M19.8 19.3L77 15.1c3.1-.2 4 1.7 3.5 4.8l-7.3 58.7c-.5 3.9-2.7 5.2-6.5 5.5l-57.5 3.5c-3.8.2-5.4-1.5-4.8-5.7l7.3-61c.6-4.2 3-5.7 8.3-6.6zm3.3 12.3v45.2c0 2.3 1.2 3.4 3.7 3.2l6.2-.4V40.1l20.4 38.6 10.3-.6V32.3l-5.6.3v36.6L36.3 31.4l-9.5.6c-2.4.1-3.7 1.2-3.7 3.5v-3.9z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Linear',
      category: 'Issue Tracking',
      hiringTag: 'Series B • Active Signals',
      left: '11%',
      top: '8%',
      size: 'md',
      animation: 'animate-hero-float-2',
      animationDelay: '-1.5s',
      opacity: 'opacity-90',
      visibility: 'hidden md:block',
      icon: (
        <div className="w-full h-full bg-[#5E6AD2] rounded-2xl flex items-center justify-center p-2.5 shadow-md border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M14.5 51.5C22.8 32.5 39.5 17.5 60 12.5c5.3-1.3 9 3.5 6.5 8.2-18 34-40 54.5-52 49.3-3-1.3-4.5-5-2-10z" opacity=".3" />
            <path d="M22 66.5C12.5 54 11 36.5 17 22.5c1.8-4.2 7-5.5 10.2-2.3l49.5 49.5c3.2 3.2 1.9 8.4-2.3 10.2-14 6-31.5 4.5-44-5L22 66.5zm55.5-22L36 3.5c-3-3-8.2-1.8-10 2.2-4.5 10-5.5 22-2.5 33.5l42 42c11.5 3 23.5 2 33.5-2.5 4-1.8 5.2-7 2.2-10L77.5 44.5z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Razorpay',
      category: 'Fintech Unicorn',
      hiringTag: 'Bengaluru • Fast Headcount',
      left: '16%',
      top: '24%',
      size: 'lg',
      animation: 'animate-hero-float-3',
      animationDelay: '-3s',
      opacity: 'opacity-95',
      visibility: 'block',
      icon: (
        <div className="w-full h-full bg-[#0C2340] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-[#0C8CE9]/40">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M25 82L44 20h22c9.5 0 15 5.5 15 13.5 0 8.5-5.5 14-14 15.5L78 82H61L51 51h-9l-9 31H25zm19-41h8c4.5 0 7.5-2.5 7.5-6.5s-3-6.5-7.5-6.5h-8l-3 13z"
              fill="#0C8CE9"
            />
            <path d="M48 20L32 68l18-20h15L48 20z" fill="#3395FF" opacity=".6" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Zepto',
      category: 'Quick Commerce',
      hiringTag: 'Series G • Scaling Engineering',
      left: '5%',
      top: '44%',
      size: 'xl',
      animation: 'animate-hero-float-4',
      animationDelay: '-2s',
      opacity: 'opacity-100',
      visibility: 'block',
      icon: (
        <div className="w-full h-full bg-[#E5094C] rounded-2xl flex items-center justify-center p-2.5 shadow-xl border border-white/30">
          <span className="font-extrabold text-white text-2xl tracking-tighter italic font-heading">
            Z
          </span>
        </div>
      ),
    },
    {
      name: 'Hasura',
      category: 'GraphQL DevTools',
      hiringTag: 'Remote India • Series C',
      left: '13%',
      top: '60%',
      size: 'md',
      animation: 'animate-hero-float-1',
      animationDelay: '-4s',
      opacity: 'opacity-85',
      visibility: 'hidden sm:block',
      icon: (
        <div className="w-full h-full bg-[#132534] rounded-2xl flex items-center justify-center p-2.5 shadow-md border border-[#1EB4D4]/30">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#1EB4D4]">
            <circle cx="50" cy="50" r="14" />
            <circle cx="50" cy="22" r="9" />
            <circle cx="50" cy="78" r="9" />
            <circle cx="22" cy="50" r="9" />
            <circle cx="78" cy="50" r="9" />
            <path d="M50 31v10M50 59v10M31 50h10M59 50h10" stroke="#1EB4D4" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Vercel',
      category: 'Frontend Cloud',
      hiringTag: 'Next.js & Edge Infra',
      left: '21%',
      top: '72%',
      size: 'lg',
      animation: 'animate-hero-float-2',
      animationDelay: '-2.5s',
      opacity: 'opacity-90',
      visibility: 'hidden md:block',
      icon: (
        <div className="w-full h-full bg-black rounded-2xl flex items-center justify-center p-3 shadow-lg border border-white/20">
          <svg viewBox="0 0 115 100" className="w-full h-full fill-white">
            <path d="M57.5 0L115 100H0L57.5 0z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Docker',
      category: 'Containers & Cloud',
      hiringTag: 'Dev Tooling Stack',
      left: '3%',
      top: '70%',
      size: 'sm',
      animation: 'animate-hero-float-3',
      animationDelay: '-1s',
      opacity: 'opacity-70',
      visibility: 'hidden lg:block',
      icon: (
        <div className="w-full h-full bg-[#0DB7ED] rounded-xl flex items-center justify-center p-2 shadow border border-white/30">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M15 52h8v8h-8zm11 0h8v8h-8zm11 0h8v8h-8zm11 0h8v8h-8zm-22-10h8v8h-8zm11 0h8v8h-8zm11 0h8v8h-8zm-11-10h8v8h-8z" />
            <path d="M85 52c-2-11-12-14-12-14-1 6-5 10-5 10h-6c-1 0-3-1-3-1v15c0 12 10 20 22 20 18 0 24-14 24-14s-5 1-11-3c-4-2-7-9-9-13z" />
          </svg>
        </div>
      ),
    },

    // ==========================================
    // 2. TOP PERIPHERY
    // ==========================================
    {
      name: 'DevRev',
      category: 'AI Dev CRM',
      hiringTag: 'Series A ($100M)',
      left: '26%',
      top: '5%',
      size: 'sm',
      animation: 'animate-hero-float-4',
      animationDelay: '-3.5s',
      opacity: 'opacity-75',
      visibility: 'hidden lg:block',
      icon: (
        <div className="w-full h-full bg-[#19202D] rounded-xl flex items-center justify-center p-2 shadow border border-[#FF5C5C]/30">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#FF5C5C]">
            <circle cx="50" cy="50" r="28" />
            <path d="M50 22v56M22 50h56" stroke="#19202D" strokeWidth="12" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Figma',
      category: 'Design Systems',
      hiringTag: 'Front-end & Canvas UI',
      right: '27%',
      top: '4%',
      size: 'sm',
      animation: 'animate-hero-float-1',
      animationDelay: '-2s',
      opacity: 'opacity-75',
      visibility: 'hidden lg:block',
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

    // ==========================================
    // 3. RIGHT FLANK (UPPER & MID RIGHT)
    // ==========================================
    {
      name: 'Supabase',
      category: 'Open Source Backend',
      hiringTag: 'PostgreSQL & Realtime',
      right: '11%',
      top: '7%',
      size: 'lg',
      animation: 'animate-hero-float-3',
      animationDelay: '-2.5s',
      opacity: 'opacity-95',
      visibility: 'hidden md:block',
      icon: (
        <div className="w-full h-full bg-[#1C2B24] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-[#3ECF8E]/40">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-[#3ECF8E]">
            <path d="M54.5 94.6c-2.4 3-7.2 1.3-7.2-2.6V56.3H11.5c-4 0-6.2-4.7-3.5-7.7L45.5 5.4c2.4-3 7.2-1.3 7.2 2.6v35.7h35.8c4 0 6.2 4.7 3.5 7.7L54.5 94.6z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Postman',
      category: 'API Platform',
      hiringTag: 'Bengaluru • Hiring SDE-1',
      right: '4%',
      top: '24%',
      size: 'xl',
      animation: 'animate-hero-float-1',
      animationDelay: '-0.5s',
      opacity: 'opacity-100',
      visibility: 'block',
      icon: (
        <div className="w-full h-full bg-[#FF6C37] rounded-2xl flex items-center justify-center p-2.5 shadow-xl border border-white/30">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <circle cx="50" cy="50" r="38" opacity=".2" />
            <path d="M72 32l-44 14 18 8 26-22z" />
            <path d="M46 54l-6 18 10-10 14-8-18 0z" opacity=".8" />
            <circle cx="34" cy="40" r="5" />
          </svg>
        </div>
      ),
    },
    {
      name: 'CRED',
      category: 'Fintech & Design',
      hiringTag: 'Bengaluru • High Bar',
      right: '16%',
      top: '25%',
      size: 'md',
      animation: 'animate-hero-float-2',
      animationDelay: '-3.8s',
      opacity: 'opacity-85',
      visibility: 'hidden sm:block',
      icon: (
        <div className="w-full h-full bg-[#111111] rounded-2xl flex items-center justify-center p-2.5 shadow-md border border-[#F5C842]/40">
          <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#F5C842] fill-none" strokeWidth="8">
            <rect x="22" y="22" width="56" height="56" rx="14" />
            <path d="M50 34v32M38 50h24" strokeLinecap="round" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Stripe',
      category: 'Payments Infrastructure',
      hiringTag: 'Developer APIs',
      right: '7%',
      top: '46%',
      size: 'lg',
      animation: 'animate-hero-float-4',
      animationDelay: '-1.8s',
      opacity: 'opacity-95',
      visibility: 'block',
      icon: (
        <div className="w-full h-full bg-[#635BFF] rounded-2xl flex items-center justify-center p-2.5 shadow-lg border border-white/20">
          <span className="font-extrabold text-white text-2xl tracking-tight font-sans">
            S
          </span>
        </div>
      ),
    },
    {
      name: 'BrowserStack',
      category: 'Dev Testing Cloud',
      hiringTag: 'Mumbai & Remote India',
      right: '17%',
      top: '62%',
      size: 'md',
      animation: 'animate-hero-float-1',
      animationDelay: '-4.2s',
      opacity: 'opacity-85',
      visibility: 'hidden md:block',
      icon: (
        <div className="w-full h-full bg-[#1C3B5E] rounded-2xl flex items-center justify-center p-2.5 shadow-md border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="38" cy="40" r="18" fill="#FF8C00" />
            <circle cx="62" cy="60" r="18" fill="#00A8E8" />
          </svg>
        </div>
      ),
    },
    {
      name: 'Raycast',
      category: 'Mac Productivity',
      hiringTag: 'React & Extension API',
      right: '22%',
      top: '74%',
      size: 'md',
      animation: 'animate-hero-float-2',
      animationDelay: '-3s',
      opacity: 'opacity-90',
      visibility: 'hidden md:block',
      icon: (
        <div className="w-full h-full bg-[#E84141] rounded-2xl flex items-center justify-center p-2.5 shadow-md border border-white/20">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <path d="M50 15L25 50h22l-6 35 34-45H53l7-25z" />
          </svg>
        </div>
      ),
    },
    {
      name: 'KubeScale',
      category: 'Cloud DevTools',
      hiringTag: 'Early Hiring Signal Detected',
      right: '3%',
      top: '70%',
      size: 'sm',
      animation: 'animate-hero-float-3',
      animationDelay: '-1.2s',
      opacity: 'opacity-70',
      visibility: 'hidden lg:block',
      icon: (
        <div className="w-full h-full bg-[#F47A38] rounded-xl flex items-center justify-center p-2 shadow border border-white/30">
          <svg viewBox="0 0 100 100" className="w-full h-full stroke-white fill-none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="50 16 82 34 82 70 50 88 18 70 18 34" />
            <circle cx="50" cy="52" r="10" fill="white" />
          </svg>
        </div>
      ),
    },
  ];

  const sizeClasses = {
    sm: 'w-8 h-8 sm:w-9 sm:h-9',
    md: 'w-10 h-10 sm:w-11 sm:h-11',
    lg: 'w-11 h-11 sm:w-13 sm:h-13',
    xl: 'w-13 h-13 sm:w-15 sm:h-15',
  };

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[640px] sm:h-[680px] lg:h-[740px] overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {startups.map((item) => (
        <div
          key={item.name}
          style={{
            left: item.left,
            right: item.right,
            top: item.top,
            animationDelay: item.animationDelay,
          }}
          className={cn(
            'absolute transition-transform duration-300 ease-out group pointer-events-auto',
            sizeClasses[item.size],
            item.animation,
            item.opacity || 'opacity-90',
            item.visibility || 'block'
          )}
        >
          {/* Tile Container with Hover Micro-interaction */}
          <div className="relative w-full h-full transition-all duration-300 ease-out transform group-hover:scale-115 group-hover:shadow-xl group-hover:z-30 cursor-pointer">
            {item.icon}

            {/* Interactive Tooltip Card on Hover */}
            <div className="opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 delay-75 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-[#171B35] text-white rounded-lg shadow-xl text-left whitespace-nowrap z-50 text-[11px] leading-tight border border-white/10">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <span>{item.name}</span>
                {item.hiringTag && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47A38] animate-pulse" />
                )}
              </div>
              <div className="text-gray-300 text-[10px]">{item.category}</div>
              {item.hiringTag && (
                <div className="text-[#F47A38] text-[9.5px] font-medium mt-0.5">
                  {item.hiringTag}
                </div>
              )}
              {/* Tooltip beak */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#171B35]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
