import React from 'react';
import { ArrowRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      author: 'Ayushi Choudhary',
      role: 'Frontend Intern',
      company: 'PayMesh Tech',
      text: 'I found an excellent frontend role through Earlynix. The process was seamless; the platform removes noise and connects candidates with early hiring teams.',
    },
    {
      author: 'Harshvardhan Joshi',
      role: 'Full Stack Engineer',
      company: 'Zendox Security',
      text: "I secured an engineering opportunity within a week. Earlynix's platform is a game-changer for early-career developers seeking verified signals.",
    },
    {
      author: 'Akash Moradiya',
      role: 'Design Engineer',
      company: 'DataOrbit Systems',
      text: "I love this approach. They didn't just ask for a generic PDF, they highlighted the real projects I had built and connected me directly with the founding team.",
    },
    {
      author: 'Harsh Potphode',
      role: 'Software Developer',
      company: 'Smallest AI',
      text: 'Getting into high-growth startups requires being in the right place before roles get flooded. Earlynix gave me that early connection.',
    },
  ];

  return (
    <section className="relative border-b border-border bg-black text-white py-20 sm:py-28 overflow-hidden text-left">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Micro Caps Category Tags */}
        <div className="flex items-center justify-between pb-6 text-2xs font-mono uppercase tracking-widest text-muted-foreground border-b border-border/60">
          <span className="px-2 py-0.5 rounded border border-border bg-card">Testimonials</span>
          <span>From Candidates</span>
        </div>

        {/* Section Headline */}
        <div className="py-10 max-w-3xl">
          <h2 className="text-3xl sm:text-5xl font-[510] font-sans tracking-[-0.022em] text-white leading-[1.15]">
            People get hired here in days.{' '}
            <span className="text-muted-foreground font-normal">
              Hear it from the ones who showed their work and landed the role.
            </span>
          </h2>
        </div>

        {/* Company Logos Bar (Rightfit Exact) */}
        <div className="py-6 border-y border-border/50 flex flex-wrap items-center justify-between gap-6 text-sm font-semibold tracking-wider text-muted-foreground/60 uppercase">
          <span className="hover:text-white transition-colors">Runable</span>
          <span className="hover:text-white transition-colors">smallest.ai</span>
          <span className="hover:text-white transition-colors">StackAI</span>
          <span className="hover:text-white transition-colors">DataOrbit</span>
          <span className="hover:text-white transition-colors">Brackets</span>
          <span className="hover:text-white transition-colors">LightWork</span>
        </div>

        {/* Testimonials Grid (Rightfit Exact) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Large Featured Testimonial Card (5 Cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <p className="text-sm sm:text-base leading-relaxed text-gray-200 font-sans">
              &quot;Earlynix&apos;s process honestly blew me away. From discovering an early signal to matching directly with the CTO, all wrapped up in just 8 days. Easily the fastest way I&apos;ve seen to land with a high momentum team that actually values shipping over resume stacking.&quot;
            </p>

            {/* Author Profile with Radiant Flame Glow Backdrop */}
            <div className="relative rounded-xl p-4 bg-gradient-to-r from-[#0052FF]/35 via-[#EC4899]/35 to-[#FF6B00]/35 border border-white/10 flex items-center gap-3">
              <span className="size-11 rounded-full bg-secondary border border-white/20 flex items-center justify-center font-bold text-white text-sm">
                AN
              </span>
              <div>
                <p className="font-semibold text-white text-sm">Akash Nagaraj</p>
                <p className="text-xs text-white/70">Frontend Engineer • PayMesh</p>
              </div>
            </div>
          </div>

          {/* Right 2x2 Grid of Cards (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {testimonials.map((item) => (
              <div
                key={item.author}
                className="rounded-2xl border border-white/10 bg-[#111111] p-5 flex flex-col justify-between space-y-4 hover:border-white/20 transition-all"
              >
                <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                  &quot;{item.text}&quot;
                </p>
                <div className="flex items-center gap-2.5 pt-2 border-t border-white/5">
                  <span className="size-7 rounded-full bg-[#1e1e1e] border border-border flex items-center justify-center text-[10px] font-bold text-white">
                    {item.author.split(' ').map(n => n[0]).join('')}
                  </span>
                  <div>
                    <p className="font-[510] text-xs text-white">{item.author}</p>
                    <p className="text-[10px] text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Social Proof Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-[#141414] text-xs font-mono">
            <span className="size-4 rounded bg-[#FF6600] flex items-center justify-center font-bold text-white text-[10px]">
              Y
            </span>
            <span className="text-muted-foreground uppercase text-[10px] tracking-wider">
              Trusted by YC & Series A Teams
            </span>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-[510] text-white hover:text-muted-foreground transition-colors cursor-pointer"
          >
            <span>Read more testimonials</span>
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
