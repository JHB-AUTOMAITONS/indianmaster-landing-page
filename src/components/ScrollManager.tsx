import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Handles scroll position on client-side navigation:
 * - "/#section" links scroll to that section once it has rendered
 *   (keeps homepage section links working from other pages).
 * - New pages start at the top; browser back/forward keeps the
 *   browser's own scroll restoration.
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let timer: number | undefined;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (attempts < 20) {
          attempts += 1;
          timer = window.setTimeout(tryScroll, 50);
        }
      };
      tryScroll();
      return () => window.clearTimeout(timer);
    }

    if (navigationType !== "POP") {
      // "instant" overrides the global `scroll-behavior: smooth` so new pages open at the top.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollManager;
