import { motion } from "motion/react";

export default function SplitTextReveal({
  text,
  className = "",
  delay = 0,
  as = "h1",
  immediate = false,
  once = true
}) {
  const words = text.split(" ");
  const Component = motion[as] || motion.div;

  return (
    <Component className={`block ${className}`}>
      {words.map((word, index) => {
        const motionProps = immediate
          ? {
              initial: { y: "110%", opacity: 0 },
              animate: { y: "0%", opacity: 1 }
            }
          : {
              initial: { y: "110%", opacity: 0 },
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once, amount: "some" }
            };

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              {...motionProps}
              transition={{
                duration: 0.8,
                delay: delay + index * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}
