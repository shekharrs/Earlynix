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
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Update URL hash without reload
        window.history.pushState(null, '', `#${cleanId}`);
      }
    },
    [location.pathname, navigate]
  );

  return { scrollTo };
}
