import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  AnimatePresence
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useCanHover } from "../../hooks/useCanHover";
import SplitTextReveal from "../motion/SplitTextReveal";

function MobileParallaxCard({ project }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Smooth touch-scroll depth parallax for mobile viewports
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.14]);

  return (
    <div
      ref={cardRef}
      className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 md:hidden"
    >
      <motion.img
        style={{ y: imgY, scale: imgScale }}
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

      {/* Animated Mobile Metric Pills */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2"
      >
        <div className="flex flex-wrap gap-1.5">
          {project.metrics.slice(0, 2).map((m) => (
            <span
              key={m.label}
              className="rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 font-mono-code text-[10px] text-zinc-200"
            >
              {m.value} {m.label}
            </span>
          ))}
        </div>
        <span className="rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-2.5 py-1 font-mono-code text-[10px] uppercase text-zinc-300">
          INSPECT
        </span>
      </motion.div>
    </div>
  );
}

export default function SelectedWork({ projects, onSelectProject }) {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const canHover = useCanHover();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (!canHover) return;
    mouseX.set(e.clientX + 28);
    mouseY.set(e.clientY - 120);
  };

  return (
    <section
      id="work"
      onMouseMove={handleMouseMove}
      className="relative w-full px-6 py-24 sm:px-12 lg:px-20 sm:py-36"
    >
      {/* Full-Width Section Header */}
      <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-zinc-400 mb-3">
            (01) SELECTED ARCHIVE
          </p>
          <div className="flex flex-wrap items-baseline gap-x-4">
            <SplitTextReveal
              as="h2"
              text="ENGINEERED"
              className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-100"
            />
            <SplitTextReveal
              as="span"
              delay={0.12}
              text="for impact."
              className="font-editorial italic text-4xl sm:text-6xl md:text-7xl text-zinc-400"
            />
          </div>
        </div>
        <p className="font-mono-code text-xs text-zinc-500">
          {canHover
            ? "HOVER ROW TO PREVIEW / CLICK FOR CASE STUDY"
            : "TAP ANY PROJECT TO INSPECT"}
        </p>
      </div>

      {/* Edge-to-Edge Interactive Project Index */}
      <div className="w-full divide-y divide-white/10 border-y border-white/10">
        {projects.map((project, idx) => {
          const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              whileTap={!canHover ? { scale: 0.985 } : undefined}
              onMouseEnter={() => {
                if (canHover) {
                  setHoveredProject(project);
                  setHoveredIndex(idx);
                }
              }}
              onMouseLeave={() => {
                if (canHover) {
                  setHoveredProject(null);
                  setHoveredIndex(null);
                }
              }}
              onClick={() => onSelectProject(project)}
              style={{ opacity: isDimmed ? 0.35 : 1 }}
              className="group w-full cursor-pointer py-8 sm:py-11 transition-all duration-300 hover:bg-white/[0.02]"
            >
              {/* Mobile Scroll-Parallax Visual Card (Hidden on Desktop) */}
              <MobileParallaxCard project={project} />

              <div className="flex w-full flex-col md:flex-row md:items-center justify-between gap-4 px-1 sm:px-2">
                <div className="flex items-baseline gap-5 sm:gap-10">
                  <span className="font-mono-code text-xs sm:text-sm text-zinc-500">
                    /{project.index}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-100 transition-transform duration-300 group-hover:translate-x-4">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-8 sm:gap-14">
                  <span className="text-xs sm:text-sm text-zinc-400">
                    {project.category}
                  </span>
                  <span className="font-mono-code text-xs text-zinc-500">
                    {project.year}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-all duration-300 group-hover:bg-zinc-100 group-hover:text-zinc-950 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Desktop Floating Spring Cursor Thumbnail (Untouched) */}
      {canHover && (
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              key={hoveredProject.id}
              initial={{ opacity: 0, scale: 0.82, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              exit={{ opacity: 0, scale: 0.82, rotate: -2 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: springX,
                top: springY
              }}
              className="pointer-events-none fixed z-30 hidden md:block h-60 w-88 overflow-hidden rounded-2xl border border-white/20 bg-zinc-900 shadow-2xl"
            >
              <img
                src={hoveredProject.image}
                alt={hoveredProject.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                <span className="font-mono-code text-[11px] uppercase text-white">
                  {hoveredProject.client}
                </span>
                <span className="font-mono-code text-[11px] text-zinc-300">
                  {hoveredProject.metrics[0]?.value}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}
