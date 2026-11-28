import { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MagneticButton from "../motion/MagneticButton";

export default function Navbar({ onOpenContact }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { label: "Selected Work", href: "#work" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Approach", href: "#approach" }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-xl">
        {/* Top scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] bg-zinc-100 origin-left"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Clean Architectural Wordmark + Minimal SVG Emblem */}
          <a
            href="#"
            className="group font-display text-lg sm:text-xl font-extrabold tracking-tighter text-zinc-100 flex items-center gap-3"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-zinc-100 transition-transform duration-500 group-hover:rotate-90"
            >
              <rect
                x="1.5"
                y="1.5"
                width="17"
                height="17"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M5.5 14.5V5.5L10 10.5L14.5 5.5V14.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
            <span>
              MONOGRAPH<sup className="ml-0.5 text-[10px] font-normal text-zinc-500">®</sup>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-mono-code text-zinc-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-zinc-100 transition-colors group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-zinc-100 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-white transition-colors"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden rounded-full border border-white/15 p-2 text-zinc-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090B] px-6 pt-28 pb-10 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="font-display text-4xl font-bold tracking-tight text-zinc-100 border-b border-white/10 pb-4"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full rounded-full bg-zinc-100 py-4 text-center text-sm font-semibold uppercase tracking-wider text-zinc-950"
            >
              Start a Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
