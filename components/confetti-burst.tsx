"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

const BRAND_COLORS = ["#127a66", "#22b8a2", "#ffffff"];
const CLIENT_LOG_PREFIX = "[CLIENT:CONFETTI]";

export function ConfettiBurst() {
  useEffect(() => {
    console.log(`${CLIENT_LOG_PREFIX} Component mounted`, {
      timestamp: new Date().toISOString(),
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    console.log(`${CLIENT_LOG_PREFIX} Reduced motion check`, {
      prefersReducedMotion,
      timestamp: new Date().toISOString(),
    });

    if (prefersReducedMotion) {
      console.log(`${CLIENT_LOG_PREFIX} Skipping confetti due to reduced motion preference`);
      return;
    }

    try {
      console.log(`${CLIENT_LOG_PREFIX} Triggering confetti burst`, {
        particleCount: 120,
        timestamp: new Date().toISOString(),
      });
      confetti({
        particleCount: 120,
        spread: 90,
        startVelocity: 45,
        origin: { y: 0.6 },
        colors: BRAND_COLORS,
      });
      console.log(`${CLIENT_LOG_PREFIX} Confetti burst triggered successfully`, {
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error(`${CLIENT_LOG_PREFIX} Failed to trigger confetti`, {
        error: error instanceof Error ? error.message : String(error),
        timestamp: new Date().toISOString(),
      });
    }
  }, []);

  return null;
}
