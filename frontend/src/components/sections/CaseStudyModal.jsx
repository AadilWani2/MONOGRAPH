import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { useCanHover } from "../../hooks/useCanHover";

export default function CaseStudyModal({ project, onClose }) {
  const canHover = useCanHover();

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Sheet (Swipe-down to dismiss on mobile, desktop untouched) */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            drag={!canHover ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_e, info) => {
              if (!canHover && (info.offset.y > 110 || info.velocity.y > 500)) {
                onClose();
              }
            }}
            className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#111114] p-6 sm:p-10 shadow-2xl"
          >
            {/* Mobile Swipe Handle Pill */}
            <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-white/20 sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-widest text-zinc-400">
                  CASE STUDY /{project.index} — {project.year}
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-zinc-100">
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full border border-white/15 p-2.5 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-xl sm:text-3xl font-bold text-zinc-100">
                    {metric.value}
                  </p>
                  <p className="mt-1 font-mono-code text-[11px] uppercase text-zinc-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="sm:col-span-2">
                <h4 className="font-mono-code text-xs uppercase text-zinc-500">
                  OVERVIEW
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-mono-code text-xs uppercase text-zinc-500">
                    CLIENT
                  </h4>
                  <p className="mt-1 text-sm text-zinc-200">{project.client}</p>
                </div>
                <div>
                  <h4 className="font-mono-code text-xs uppercase text-zinc-500">
                    ROLE
                  </h4>
                  <p className="mt-1 text-sm text-zinc-200">{project.role}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1 font-mono-code text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 hover:bg-white"
              >
                Live Experience
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
