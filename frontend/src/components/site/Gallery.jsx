import { motion } from "framer-motion";
import { PHOTOS } from "../../data/site";

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Frame = ({ src, alt, label, i, className }) => (
  <motion.div
    variants={reveal}
    custom={i}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
    className={`group relative overflow-hidden rounded-2xl border border-white/10 ${className}`}
    data-testid={`gallery-item-${i}`}
  >
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
    <span className="absolute bottom-5 left-5 text-sm font-bold tracking-wide">
      {label}
    </span>
  </motion.div>
);

export const Gallery = () => {
  return (
    <section
      id="work"
      className="relative py-24 md:py-32 lg:py-40 max-w-[1600px] mx-auto px-6 md:px-12"
      data-testid="gallery-section"
    >
      <div className="mb-14 md:mb-20">
        <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-[var(--av-primary)] font-bold mb-4">
          [ The work ]
        </p>
        <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.9]">
          Real cars.
          <br />
          <span className="text-stroke">Real results.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 md:gap-6 auto-rows-[280px] md:auto-rows-[300px]">
        <Frame
          src={PHOTOS.bikeFull}
          alt="Royal Enfield fully detailed at Auto Venus"
          label="Full Detail · Royal Enfield"
          i={0}
          className="md:col-span-2 md:row-span-2 h-full"
        />
        <Frame
          src={PHOTOS.storefront}
          alt="Skoda inside Auto Venus Detailing Studio"
          label="In the studio · Tathawade"
          i={1}
          className="md:col-span-4 h-full"
        />
        <Frame
          src={PHOTOS.interior}
          alt="Interior door panel before and after detailing"
          label="Interior Restoration · Before / After"
          i={2}
          className="md:col-span-2 h-full"
        />
        <Frame
          src={PHOTOS.camry}
          alt="Toyota Camry ceramic coated at Auto Venus"
          label="Ceramic Coating · Toyota Camry"
          i={3}
          className="md:col-span-2 h-full"
        />
      </div>
    </section>
  );
};
