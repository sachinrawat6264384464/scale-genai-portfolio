"use client";

import { useEffect, useState } from "react";

export function useScrollDirection() {
  const [visible, setVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (currentY <= 80) {
        setVisible(true);
      } else if (currentY > lastScrollY + 6) {
        setVisible(false);
      } else if (currentY < lastScrollY - 6) {
        setVisible(true);
      }

      lastScrollY = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { visible, isScrolled };
}
