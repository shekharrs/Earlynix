import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useScrollTo } from '@/hooks/useScrollTo';
import { ArrowRight, Shield } from 'lucide-react';

interface FinalCTASectionProps {
  onJoinClick?: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  onJoinClick,
}) => {
  const { scrollTo } = useScrollTo();

  const handleJoin = () => {
    if (onJoinClick) {
      onJoinClick();
    } else {
      scrollTo('#founding-50');
    }
  };

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white border-t border-brand-border">
      <Container size="md">
        <div className="rounded-3xl bg-brand-midnight p-6 sm:p-12 lg:p-16 text-center text-white relative overflow-hidden shadow-popover">
          {/* Subtle background glow */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-tangerine/15 rounded-full blur-3xl -z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-tangerine text-xs font-semibold">
              <Shield className="h-3.5 w-3.5" />
              <span>Founding Cohort</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight text-balance">
              Stop searching only where everyone else is searching.
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed text-balance">
              Get early access to a smarter way to discover opportunities. Join our founding waitlist today.
            </p>

            <div className="pt-2 relative">
              {/* Warm radial glow behind button */}
              <div
                className="pointer-events-none absolute -inset-2 left-1/2 -translate-x-1/2 w-72 h-16 bg-[#F47A38]/30 rounded-full blur-xl -z-0"
                aria-hidden="true"
              />
              <Button
                variant="primary"
                size="lg"
                onClick={handleJoin}
                className="relative z-10 w-full sm:w-auto text-base font-semibold px-8 py-3.5 rounded-xl shadow-xl shadow-[#F47A38]/25 group"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <p className="text-xs text-gray-400 pt-2">
              Free beta access for the first 50 founding members • Strictly confidential • No spam
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
