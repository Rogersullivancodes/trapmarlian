import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KEY = "tm_cookies_v1";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const decide = (val) => {
    try { localStorage.setItem(KEY, val); } catch {}
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="cookie-banner"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[70] bg-black/90 backdrop-blur-md border border-white/15 p-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-blood mb-2">// Cookies</p>
          <p className="font-mono text-sm text-white/80">
            We use cookies to enhance your experience. By continuing to visit this site you agree to
            our use of cookies.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => decide("accept")}
              data-testid="cookie-accept-btn"
              className="bg-blood hover:bg-blood-hover px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white"
            >
              Accept
            </button>
            <button
              onClick={() => decide("decline")}
              data-testid="cookie-decline-btn"
              className="border border-white/30 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white hover:bg-white hover:text-black transition-colors"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
