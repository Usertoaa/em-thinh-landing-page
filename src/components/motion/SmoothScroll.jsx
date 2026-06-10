import { useEffect } from "react";
import Lenis from "lenis";

function SmoothScroll({ children }) {
  useEffect(() => {

    const lenis = new Lenis({
      duration: 1.8,
      smoothWheel: true,
      smoothTouch: false,

      easing: (t) => {
        return Math.min(
          1,
          1.001 - Math.pow(2, -10 * t)
        );
      },
    });

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };

  }, []);

  return children;
}

export default SmoothScroll;