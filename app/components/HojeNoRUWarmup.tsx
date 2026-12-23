"use client";

import { useEffect } from "react";

const HEALTH_URL = "https://hoje-no-ru-api.onrender.com/health";
const INTERVAL_MS = 10 * 60 * 1000;

export default function HojeNoRUWarmup() {
  useEffect(() => {
    let lastRequest = 0;
    let lastActivity = Date.now();

    // Start the API ahead of a potential visit, without scraping the UFC.
    // Stop sending requests in hidden or inactive tabs and never run a
    // server-side keep-alive job that would consume the free hours 24/7.
    function warmup() {
      const now = Date.now();
      if (document.visibilityState !== "visible" ||
          now - lastActivity > INTERVAL_MS ||
          now - lastRequest < INTERVAL_MS) return;
      lastRequest = now;
      // A cross-origin health request only needs to reach the server; access
      // to its response body is unnecessary, so keep the API's CORS narrow.
      void fetch(HEALTH_URL, {
        mode: "no-cors",
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer",
      }).catch(() => {
        // Warmup is opportunistic and must never interfere with the portfolio.
      });
    }

    function onActivity() {
      lastActivity = Date.now();
      warmup();
    }

    warmup();
    const interval = window.setInterval(warmup, INTERVAL_MS);
    const events = ["pointerdown", "keydown", "scroll", "focus"] as const;
    events.forEach((event) => window.addEventListener(event, onActivity, { passive: true }));
    document.addEventListener("visibilitychange", onActivity);

    return () => {
      window.clearInterval(interval);
      events.forEach((event) => window.removeEventListener(event, onActivity));
      document.removeEventListener("visibilitychange", onActivity);
    };
  }, []);

  return null;
}
