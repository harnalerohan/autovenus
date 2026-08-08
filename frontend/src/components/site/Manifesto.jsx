import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MANIFESTO, PHOTOS } from "../../data/site";

const Word = ({ children, range, progress }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em]">
      {children}
    </motion.span>
  );
};

const Chapter = ({ item, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });
  const words = item.body.split(" ");

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-12 md:py-16 border-t border-white/10"
      data-testid={`manifesto-chapter-${item.no}`}
    >
      <div className="md:col-span-5 flex items-baseline gap-4 pr-4">
        <span className="font-display text-[var(--av-primary)] text-6xl md:text-7xl leading-none">
          {item.no}
        </span>
        <h3 className="font-display uppercase text-4xl md:text-5xl leading-none">
          {item.title}
        </h3>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="font-archivo text-2xl md:text-3xl lg:text-4xl leading-[1.3] tracking-tight flex flex-wrap">
          {words.map((w, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {w}
            </Word>
          ))}
        </p>
      </div>
    </div>
  );
};

export const Manifesto = () => {
  return (
    <section
      id="studio"
      className="relative bg-[#080808] border-y border-white/10"
      data-testid="manifesto-section"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-[var(--av-primary)] font-bold mb-5">
              [ The studio ]
            </p>
            <h2 className="font-display uppercase text-5xl md:text-6xl leading-[0.9] mb-8">
              Built on
              <br />
              obsession
            </h2>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src={PHOTOS.bikeClose}
                alt="Royal Enfield detail work at Auto Venus Detailing Studio"
                className="w-full h-[320px] md:h-[380px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="font-display text-2xl leading-none">
                  <span className="text-[var(--av-primary)]">AUTO</span> VENUS
                </p>
                <p className="text-xs text-white/60 tracking-widest uppercase mt-1">
                  Detailing Studio · Tathawade
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {MANIFESTO.map((item, i) => (
              <Chapter key={item.no} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
