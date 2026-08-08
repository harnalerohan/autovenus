const WORDS = [
  "Ceramic Coating",
  "Graphene Matrix",
  "Paint Protection Film",
  "Interior Detailing",
  "Paint Correction",
  "Foam Wash",
];

export const Marquee = () => {
  const strip = [...WORDS, ...WORDS];
  return (
    <div
      className="relative py-8 md:py-12 border-y border-white/10 bg-[#080808] overflow-hidden"
      data-testid="marquee"
    >
      <div className="av-marquee">
        {strip.map((w, i) => (
          <span
            key={i}
            className="font-display uppercase text-5xl md:text-7xl lg:text-8xl mx-8 flex items-center gap-8"
          >
            <span className={i % 2 === 0 ? "text-white" : "text-stroke"}>
              {w}
            </span>
            <span className="text-[var(--av-primary)] text-3xl md:text-5xl">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};
