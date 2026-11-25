import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useScrollTo } from '@/hooks/useScrollTo';
import { ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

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
    <section className="py-20 sm:py-28 bg-white">
      <Container size="md">
        <div className="rounded-card bg-brand-paper p-8 sm:p-12 lg:p-14 text-center border border-brand-border shadow-subtle relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sage/60 text-brand-forest text-xs font-sans font-semibold tracking-wider uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{siteConfig.tagline}</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-display font-medium text-brand-ink tracking-tight leading-tight text-balance">
              Stop searching only where everyone else is searching.
            </h2>

            <p className="text-base text-brand-muted font-sans leading-relaxed text-balance">
              Get early access to a smarter way to discover opportunities. Join our first 50 founding members today.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={handleJoin}
                className="w-full sm:w-auto text-base font-medium shadow-subtle group"
              >
                <span>Join the Waitlist</span>
                <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>

            <p className="text-xs text-brand-muted font-sans pt-1">
              Free beta access for the first 50 founding members • Strictly confidential
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
