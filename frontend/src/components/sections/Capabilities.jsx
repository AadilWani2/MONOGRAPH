import { motion } from "motion/react";
import { Layers, Cpu, Sparkles, ShieldCheck } from "lucide-react";
import SplitTextReveal from "../motion/SplitTextReveal";
import { useCanHover } from "../../hooks/useCanHover";

const pillars = [
  {
    num: "01",
    title: "Kinetic Interface Engineering",
    desc: "Bespoke scroll choreography, split-text typography, and physics-driven micro-interactions calibrated for 120fps desktop and mobile displays.",
    icon: Sparkles,
    tags: ["Motion", "Lenis", "GSAP", "60-120 FPS"]
  },
  {
    num: "02",
    title: "Four-Tier Full-Stack Architecture",
    desc: "Strict decoupling across Presentation, Service, API Business Logic, and Persistence tiers for maintainable, production-grade scalability.",
    icon: Layers,
    tags: ["React", "Node.js", "Express", "REST API"]
  },
  {
    num: "03",
    title: "Interactive 3D & Spatial Web",
    desc: "Lightweight WebGL product configurators and custom GLSL shaders optimized with compressed assets so mobile battery and data stay untouched.",
    icon: Cpu,
    tags: ["Three.js", "R3F", "GLSL", "Optimization"]
  },
  {
    num: "04",
    title: "Core Web Vitals & Edge Security",
    desc: "Zero layout shift, sub-50ms INP responsiveness, semantic SEO structure, and hardened API validation baked in from day one.",
    icon: ShieldCheck,
    tags: ["Core Web Vitals", "SEO", "WCAG", "Edge CDN"]
  }
];

export default function Capabilities() {
  const canHover = useCanHover();

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="font-mono-code text-xs uppercase tracking-widest text-zinc-400 mb-3">
            (02) CAPABILITIES & DISCIPLINE
          </p>
          <SplitTextReveal
            as="h2"
            text="AESTHETIC PRECISION MEETS SYSTEM RIGOR"
            className="font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-zinc-100"
          />
          <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-400">
            Most creative sites sacrifice speed for spectacle. We engineer both—combining
            museum-grade visual motion with clean backend separation.
          </p>
        </div>

        {/* Sticky Depth-Stacking Cards on Right */}
        <div id="approach" className="lg:col-span-7 flex flex-col gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.num}
                initial={
                  canHover
                    ? { opacity: 0, y: 30 }
                    : { opacity: 0, y: 36, scale: 0.94 }
                }
                whileInView={
                  canHover
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                whileTap={!canHover ? { scale: 0.975 } : undefined}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: canHover ? "tween" : "spring",
                  stiffness: 220,
                  damping: 24,
                  duration: 0.65,
                  delay: idx * 0.06
                }}
                style={{ top: `${96 + idx * 18}px` }}
                className="sticky rounded-3xl border border-white/10 bg-[#111114] md:bg-[#111114]/95 md:backdrop-blur-xl p-7 sm:p-10 shadow-2xl will-change-transform transform-gpu"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-zinc-400">
                    PILLAR // {pillar.num}
                  </span>
                  <motion.div
                    whileInView={!canHover ? { rotate: [0, -10, 10, 0] } : undefined}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.div>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
                  {pillar.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-code text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
