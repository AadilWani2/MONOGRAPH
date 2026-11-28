import VelocityMarquee from "../motion/VelocityMarquee";

export default function VelocityBand() {
  return (
    <section className="border-y border-white/10 bg-zinc-950/80 py-6 sm:py-10 overflow-hidden">
      <VelocityMarquee
        baseVelocity={-1.8}
        items={[
          "Creative Engineering",
          "Motion Systems",
          "Interactive 3D",
          "4-Tier Architecture"
        ]}
      />
      <VelocityMarquee
        baseVelocity={1.8}
        items={[
          "Design Systems",
          "High-Conversion SaaS",
          "Editorial Flagships",
          "Edge Performance"
        ]}
      />
    </section>
  );
}