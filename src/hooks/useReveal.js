import { useEffect, useRef, useState } from "react";

/**
 * Intersection-observer powered reveal hook.
 * Returns [ref, visible] — attach ref to the element you want to animate in.
 */
export const useReveal = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
};
