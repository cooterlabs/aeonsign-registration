"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

const BRAND_COLORS = ["#127a66", "#22b8a2", "#ffffff"];

export function ConfettiBurst() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    confetti({
      particleCount: 120,
      spread: 90,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors: BRAND_COLORS,
    });
  }, []);

  return null;
}
