import { motion } from "motion/react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import MagneticButton from "../motion/MagneticButton";

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#09090B] px-6 py-24 sm:px-12 lg:px-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start sm:items-center sm:text-center"
        >
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-500">
            GET IN TOUCH
          </p>

          <h2 className="mt-3 font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight text-zinc-100">
            Let’s build something
            <span className="block font-editorial italic font-normal text-4xl sm:text-6xl lg:text-7xl text-zinc-400 mt-1">
              worth remembering.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
            Have a project in mind or want to collaborate on a digital product?
            Let’s talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onOpenContact}
              className="inline-flex items-center gap-2.5 rounded-full bg-zinc-100 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-950 hover:bg-white transition-colors"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <a
              href="mailto:hello@monograph.studio"
              className="rounded-full border border-white/15 px-7 py-4 text-xs sm:text-sm font-medium text-zinc-300 hover:border-white/35 hover:text-white transition-colors"
            >
              hello@monograph.studio
            </a>
          </div>
        </motion.div>

        {/* Minimal Bottom Bar */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500">
          <span>© 2026 MONOGRAPH. All rights reserved.</span>

          <div className="flex items-center gap-8">
            <a
              href="#work"
              className="relative py-0.5 hover:text-zinc-200 transition-colors group"
            >
              Work
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-zinc-200 transition-all duration-300 group-hover:w-full" />
            </a>
            <a
              href="#capabilities"
              className="relative py-0.5 hover:text-zinc-200 transition-colors group"
            >
              Capabilities
              <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-zinc-200 transition-all duration-300 group-hover:w-full" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
