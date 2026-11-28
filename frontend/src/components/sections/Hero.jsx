import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring
} from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import SplitTextReveal from "../motion/SplitTextReveal";
import MagneticButton from "../motion/MagneticButton";
import { useCanHover } from "../../hooks/useCanHover";

export default function Hero({ onOpenContact }) {
  const portalWrapperRef = useRef(null);
  const canHover = useCanHover();

  const { scrollYProgress } = useScroll({
    target: portalWrapperRef,
    offset: ["start 82%", "start 22%"]
  });

  // Pure GPU transform (scale + borderRadius) instead of CPU-heavy clip-path
  const portalScale = useTransform(
    scrollYProgress,
    [0, 1],
    [canHover ? 0.56 : 0.84, 1]
  );
  const portalRadius = useTransform(
    scrollYProgress,
    [0, 1],
    [canHover ? 999 : 48, 0]
  );

  // Subtle counter-zoom on the inner image
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  const centerPillOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const fullHudOpacity = useTransform(scrollYProgress, [0.45, 0.9], [0, 1]);

  // Desktop-only 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 150,
    damping: 25
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 150,
    damping: 25
  });

  const handlePortalMouseMove = (e) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePortalMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-6 bg-[#09090B] overflow-x-clip">
      {/* Zero-blur radial gradient (replaces laggy blur-[150px] on mobile GPUs) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 80% 10%, rgba(244, 63, 94, 0.09), transparent 55%)"
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <SplitTextReveal
              as="h1"
              immediate
              text="ARCHITECTING"
              className="font-display text-[clamp(2.35rem,5.2vw,4.6rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-zinc-100"
            />
            <div className="mt-1 sm:mt-2 flex flex-wrap items-baseline gap-x-4">
              <SplitTextReveal
                as="span"
                immediate
                delay={0.12}
                text="KINETIC"
                className="font-display text-[clamp(2.35rem,5.2vw,4.6rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-zinc-100"
              />
              <SplitTextReveal
                as="span"
                immediate
                delay={0.22}
                text="web flagships."
                className="font-editorial italic font-normal text-[clamp(2.7rem,6vw,5.3rem)] leading-[0.92] text-zinc-300"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col justify-between lg:border-l lg:border-white/10 lg:pl-8"
          >
            <p className="text-sm leading-relaxed text-zinc-400">
              An independent engineering practice designing tactile interfaces,
              scroll-choreographed experiences, and resilient full-stack systems.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 hover:bg-white transition-colors"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <motion.a
                href="#work"
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:border-white/35 hover:text-white transition-colors"
              >
                Archive (04)
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hardware-Composited Expanding Portal */}
      <div
        ref={portalWrapperRef}
        onMouseMove={handlePortalMouseMove}
        onMouseLeave={handlePortalMouseLeave}
        style={{ perspective: canHover ? 1200 : "none" }}
        className="relative mt-12 sm:mt-16 h-[74vh] sm:h-[88vh]"
      >
        <div className="sticky top-20 sm:top-24 h-[46vh] sm:h-[66vh] w-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              scale: portalScale,
              borderRadius: portalRadius,
              rotateX: canHover ? rotateX : 0,
              rotateY: canHover ? rotateY : 0
            }}
            className="group relative h-full w-full overflow-hidden bg-zinc-900 will-change-transform transform-gpu"
          >
            <motion.img
              style={{ scale: imageScale }}
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80"
              alt="Monograph Kinetic Showreel"
              className="h-full w-full object-cover opacity-90 will-change-transform"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-black/20 to-black/25" />

            {/* Compact Pill Center Label */}
            <motion.div
              style={{ opacity: centerPillOpacity }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/75 px-5 py-2.5 shadow-xl">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-950">
                  <Play className="h-3.5 w-3.5 fill-zinc-950 ml-0.5" />
                </span>
                <span className="font-mono-code text-[11px] uppercase tracking-widest text-white">
                  REEL 2026 // SCROLL
                </span>
              </div>
            </motion.div>

            {/* Full-Screen Expanded HUD */}
            <motion.div style={{ opacity: fullHudOpacity }}>
              <div className="absolute top-5 left-5 right-5 sm:top-8 sm:left-10 sm:right-10 flex items-center justify-between font-mono-code text-[11px] uppercase tracking-widest text-zinc-300/85">
                <span>REEL // 01 — INTERACTIVE SYSTEMS</span>
                <span className="hidden sm:inline">60–120 FPS HARDWARE ACCELERATED</span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-10 sm:right-10 flex flex-wrap items-end justify-between gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-3.5 group/btn"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 transition-transform duration-300 group-hover/btn:scale-110">
                    <Play className="h-4 w-4 fill-zinc-950 ml-0.5" />
                  </span>
                  <div>
                    <p className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-400">
                      FEATURED CASE INDEX
                    </p>
                    <p className="font-display text-sm sm:text-lg font-bold text-white">
                      Explore Selected Flagships
                    </p>
                  </div>
                </a>

                <div className="hidden sm:flex items-center gap-6 rounded-full border border-white/15 bg-black/70 px-5 py-2 font-mono-code text-[11px] text-zinc-300">
                  <span>INP &lt; 16MS</span>
                  <span className="h-3 w-[1px] bg-white/20" />
                  <span>FULL ARCHIVE BELOW ↓</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
