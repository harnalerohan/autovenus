import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Star } from "lucide-react";
import { BRAND, PHOTOS } from "../../data/site";

const line = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { delay: 0.35 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Mask = ({ children, i }) => (
  <span className="block overflow-hidden">
    <motion.span
      variants={line}
      custom={i}
      initial="hidden"
      animate="show"
      className="block"
    >
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden"
      data-testid="hero-section"
    >
      {/* Parallax image */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={PHOTOS.camry}
          alt="Glossy ceramic-coated car at Auto Venus Detailing Studio"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 min-h-[100svh] flex flex-col justify-end pb-16 md:pb-24"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-[var(--av-primary)] font-bold"
        >
          <Star size={13} className="fill-[var(--av-primary)]" />
          Tathawade, Pune · Cars & Motorcycles
        </motion.div>

        <h1 className="font-display uppercase leading-[0.86] text-[15vw] md:text-[12vw] lg:text-[11rem]">
          <Mask i={0}>
            <span className="text-white">Detailing</span>
          </Mask>
          <Mask i={1}>
            <span className="text-stroke-amber">that lasts</span>
          </Mask>
        </h1>

        <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="max-w-md text-base md:text-lg text-white/70 leading-relaxed"
          >
            Premium ceramic & graphene coatings, paint protection film and
            interior restoration — engineered under studio lights for a finish
            you keep photographing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <a
              href="#services"
              data-testid="hero-explore-button"
              className="rounded-full bg-[var(--av-primary)] text-black px-7 py-4 text-sm font-bold hover:bg-white transition-colors duration-200"
            >
              Explore Services
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=Hi%20Auto%20Venus%2C%20I%27d%20like%20a%20detailing%20quote.`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-button"
              className="rounded-full border border-white/25 text-white px-7 py-4 text-sm font-bold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Get a Quote
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-6 right-6 md:right-12 z-10 flex items-center gap-2 text-white/50 text-xs tracking-widest uppercase"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.div>
    </section>
  );
};
