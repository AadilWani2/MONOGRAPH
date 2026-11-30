import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Send } from "lucide-react";
import { useLenis } from "lenis/react";
import { portfolioService } from "../../services/portfolioService";

export default function ContactDrawer({ open, onClose }) {
  const lenis = useLenis();
  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "$10k – $25k",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, lenis, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await portfolioService.sendInquiry(form);
      setStatus({ type: "success", text: res.message });
      setForm({ name: "", email: "", budget: "$10k – $25k", message: "" });
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto overscroll-contain border-l border-white/15 bg-[#0E0E11] p-6 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs uppercase tracking-widest text-rose-400">
                  NEW COMMISSION
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 p-2 text-zinc-300 hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-zinc-100">
                Let’s build something unforgettable.
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Share your timeline and goals. Direct response within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="block font-mono-code text-xs uppercase text-zinc-400 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-zinc-100 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-code text-xs uppercase text-zinc-400 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-zinc-100 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono-code text-xs uppercase text-zinc-400 mb-2">
                    Estimated Scope
                  </label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-[#141418] px-4 py-3 text-sm text-zinc-100 focus:border-rose-500 focus:outline-none"
                  >
                    <option>$5k – $10k (Landing Flagship)</option>
                    <option>$10k – $25k (Full-Stack Product)</option>
                    <option>$25k+ (Custom 3D / Enterprise)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono-code text-xs uppercase text-zinc-400 mb-2">
                    Project Brief
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your product, launch date, and visual ambitions..."
                    className="w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-zinc-100 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                {status && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs ${
                      status.type === "success"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 py-3.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-white disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? "Transmitting..." : "Send Project Brief"}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>

            <p className="mt-8 font-mono-code text-[11px] text-zinc-500">
              SECURED VIA 4-TIER REST PIPELINE // MONOGRAPH STUDIO
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
