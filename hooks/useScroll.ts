"use client";

import { useState, useEffect } from "react";

interface ScrollState {
  scrolled: boolean;
  scrollY: number;
}

export function useScroll(threshold: number = 20): ScrollState {
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrolled: false,
    scrollY: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollState({
        scrolled: currentScrollY > threshold,
        scrollY: currentScrollY,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrollState;
}

export default useScroll;