import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { X, EnvelopeSimple, CheckCircle } from "@phosphor-icons/react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const STORAGE_KEY = "tm_newsletter_seen_v1";

export default function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch {}
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post(`${API}/newsletter`, { email, source: "newsletter_modal" });
      setStatus("ok");
      try { localStorage.setItem(STORAGE_KEY, "1"); } catch {}
      setTimeout(() => setOpen(false), 1800);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="newsletter-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] flex items-center justify-center px-4"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={close} />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/15 p-8 md:p-10"
          >
            <button
              onClick={close}
              data-testid="newsletter-close"
              className="absolute top-4 right-4 text-white/60 hover:text-blood"
              aria-label="close"
            >
              <X size={22} />
            </button>

            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / Mailing list
            </span>
            <h3 className="mt-3 font-display text-4xl md:text-5xl tracking-tighter leading-[0.9] text-white">
              First in line. <br />
              Every <span className="text-blood">drop.</span>
            </h3>
            <p className="mt-3 font-mono text-sm text-white/60">
              New singles, tour pre-sales and unreleased visuals — direct to your inbox. No spam.
            </p>

            <form onSubmit={submit} className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center border border-white/15 px-3 focus-within:border-blood">
                <EnvelopeSimple size={16} className="text-white/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="newsletter-email-input"
                  placeholder="you@email.com"
                  className="flex-1 bg-transparent outline-none px-3 py-3 font-mono text-sm text-white placeholder-white/30"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                data-testid="newsletter-submit-btn"
                className="bg-blood hover:bg-blood-hover px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white disabled:opacity-50"
              >
                {status === "ok" ? (
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" /> You're in
                  </span>
                ) : status === "loading" ? (
                  "Sending…"
                ) : (
                  "Subscribe"
                )}
              </button>
            </form>
            {status === "error" ? (
              <p className="mt-3 font-mono text-xs text-blood" data-testid="newsletter-error">
                Hmm, that didn't work. Try a different email.
              </p>
            ) : null}
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              By subscribing you agree to our terms.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
