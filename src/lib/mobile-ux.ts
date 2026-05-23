"use client";

import { useEffect, useState } from "react";

/**
 * Hook to detect if device is touch-capable.
 * Returns true for mobile/tablet devices.
 */
export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isTouch;
}
