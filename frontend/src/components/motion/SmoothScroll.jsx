import { ReactLenis } from "lenis/react";
import { useCanHover } from "../../hooks/useCanHover";

export default function SmoothScroll({ children }) {
  const canHover = useCanHover();

  // Mobile touchscreens already have hardware-composited momentum scrolling.
  // Bypassing JS scroll interception eliminates touch lag on low-end phones.
  if (!canHover) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 0.95
      }}
    >
      {children}
    </ReactLenis>
  );
}
