import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useInView
} from "motion/react";
import { useCanHover } from "../../hooks/useCanHover";

const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export default function VelocityMarquee({ items = [], baseVelocity = -2.2 }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "100px" });
  const canHover = useCanHover();

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.5], {
    clamp: false
  });

  const skewX = useTransform(smoothVelocity, [-1500, 0, 1500], [-7, 0, 7]);
  const directionFactor = useRef(1);

  useAnimationFrame((_t, delta) => {
    // Pause CPU work completely when off-screen
    if (!isInView) return;

    // Clamp delta so tab-switching or frame spikes never cause a jump
    const safeDelta = Math.min(delta, 50);
    let moveBy = directionFactor.current * baseVelocity * (safeDelta / 1000);

    if (canHover) {
      if (velocityFactor.get() < 0) {
        directionFactor.current = -1;
      } else if (velocityFactor.get() > 0) {
        directionFactor.current = 1;
      }
      moveBy += directionFactor.current * moveBy * velocityFactor.get();
    }

    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden whitespace-nowrap py-4 select-none"
    >
      <motion.div
        style={{
          x,
          skewX: canHover ? skewX : 0
        }}
        className="inline-flex items-center gap-8 will-change-transform transform-gpu"
      >
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-8">
            <span className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight uppercase text-zinc-100">
              {item}
            </span>
            <span className="font-editorial italic text-4xl sm:text-6xl text-zinc-600">
              /
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
