import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      let attempts = 0;

      const tryScroll = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (tryScroll()) return undefined;

      // Poll briefly while AnimatePresence (mode="wait", ~280ms) mounts the target route
      const interval = window.setInterval(() => {
        attempts += 1;
        if (tryScroll() || attempts >= 14) {
          window.clearInterval(interval);
        }
      }, 50);

      return () => window.clearInterval(interval);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}
