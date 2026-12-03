import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useScrollTo() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollTo = useCallback(
    (targetId: string) => {
      const cleanId = targetId.replace(/^#/, '');

      // If on another route (like /privacy or /terms), navigate home first with hash
      if (location.pathname !== '/') {
        navigate(`/#${cleanId}`);
        return;
      }

      const element = document.getElementById(cleanId);
      if (element) {
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        element.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        // Update URL hash without reload
        window.history.pushState(null, '', `#${cleanId}`);

        if (cleanId === 'waitlist') {
          window.setTimeout(() => {
            const emailInput = element.querySelector<HTMLInputElement>('input[type="email"]');
            emailInput?.focus({ preventScroll: true });
          }, prefersReducedMotion ? 50 : 550);
        }
      }
    },
    [location.pathname, navigate]
  );

  return { scrollTo };
}
