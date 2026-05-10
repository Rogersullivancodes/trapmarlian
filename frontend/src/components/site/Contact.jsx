import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { PaperPlaneTilt, CheckCircle } from "@phosphor-icons/react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "booking", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await axios.post(`${API}/contact`, form);
      setStatus("ok");
      setForm({ name: "", email: "", subject: "booking", message: "" });
    } catch (err) {
      setStatus("idle");
      setError(err?.response?.data?.detail?.[0]?.msg || "Could not send. Check fields and try again.");
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative bg-[#050505] py-24 md:py-32 border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
            / 07 — Booking & Contact
          </span>
          <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-[0.85] text-white">
            Get in <span className="text-blood">touch.</span>
          </h2>
          <p className="mt-6 font-mono text-sm text-white/60 max-w-md">
            For shows, features, sync licensing or press — drop a message. The team gets back within
            48 hours.
          </p>

          <dl className="mt-10 space-y-6 font-mono text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Bookings</dt>
              <dd className="mt-1">
                <a
                  href="mailto:bookings@trapmarlian.com"
                  data-testid="contact-email-bookings"
                  className="text-white link-underline"
                >
                  bookings@trapmarlian.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Press / Features</dt>
              <dd className="mt-1">
                <a
                  href="mailto:press@trapmarlian.com"
                  className="text-white link-underline"
                >
                  press@trapmarlian.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-white/40">Management</dt>
              <dd className="mt-1 text-white">AGRABAH Collective — Lagos</dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7"
          data-testid="contact-form"
        >
          <Field
            label="Name"
            name="name"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
            required
            testid="contact-input-name"
          />
          <Field
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
            required
            testid="contact-input-email"
          />
          <div className="md:col-span-2">
            <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">
              Inquiry Type
            </label>
            <div className="flex flex-wrap gap-2">
              {["booking", "feature", "press", "sync", "general"].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setForm({ ...form, subject: s })}
                  data-testid={`contact-subject-${s}`}
                  className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] border transition-colors ${
                    form.subject === s
                      ? "border-blood bg-blood text-white"
                      : "border-white/20 text-white/70 hover:border-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">
              Message
            </label>
            <textarea
              required
              minLength={1}
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              data-testid="contact-input-message"
              className="w-full bg-transparent border border-white/15 focus:border-blood outline-none px-4 py-3 font-mono text-sm text-white placeholder-white/30 resize-none"
              placeholder="Tell us about the project, dates, budget, links…"
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Response time ~ 48h
            </p>
            <button
              type="submit"
              data-testid="contact-submit-btn"
              disabled={status === "loading"}
              className="inline-flex items-center gap-3 bg-blood hover:bg-blood-hover px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white disabled:opacity-50"
            >
              {status === "ok" ? (
                <>
                  <CheckCircle size={18} weight="fill" /> Sent
                </>
              ) : (
                <>
                  <PaperPlaneTilt size={16} /> {status === "loading" ? "Sending…" : "Send Message"}
                </>
              )}
            </button>
          </div>
          {error ? (
            <p className="md:col-span-2 font-mono text-xs text-blood" data-testid="contact-error">
              {error}
            </p>
          ) : null}
          {status === "ok" ? (
            <p
              className="md:col-span-2 font-mono text-xs text-white/70"
              data-testid="contact-success"
            >
              Message received. We'll be in touch.
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", value, onChange, required, testid }) {
  return (
    <div>
      <label className="block font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        data-testid={testid}
        className="w-full bg-transparent border-b border-white/20 focus:border-blood outline-none py-2 font-mono text-sm text-white placeholder-white/30"
        placeholder=""
      />
    </div>
  );
}
