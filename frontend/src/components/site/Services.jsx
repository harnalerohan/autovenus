import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, BRAND } from "../../data/site";

const card = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: (i % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Services = () => {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 lg:py-40 max-w-[1600px] mx-auto px-6 md:px-12"
      data-testid="services-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
        <div>
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-[var(--av-primary)] font-bold mb-4">
            [ What we do ]
          </p>
          <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.9]">
            Full-service
            <br />
            <span className="text-stroke">detailing</span>
          </h2>
        </div>
        <p className="max-w-sm text-white/60 leading-relaxed">
          Every service is carried out in-house with premium chemistry and
          controlled process — for cars and motorcycles alike.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.a
              key={s.id}
              href={`https://wa.me/${BRAND.whatsapp}?text=Hi%20Auto%20Venus%2C%20I%27m%20interested%20in%20${encodeURIComponent(
                s.title,
              )}.`}
              target="_blank"
              rel="noopener noreferrer"
              variants={card}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              data-testid={`service-card-${s.id}`}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0d0d] p-7 md:p-8 min-h-[248px] hover:border-[var(--av-primary)]/60 transition-colors duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--av-primary)]/10 text-[var(--av-primary)] group-hover:bg-[var(--av-primary)] group-hover:text-black transition-colors duration-300">
                  <Icon size={22} />
                </div>
                <span className="text-[11px] tracking-widest uppercase text-white/40 border border-white/10 rounded-full px-3 py-1">
                  {s.tag}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-archivo font-bold text-2xl md:text-[1.7rem] tracking-tight">
                    {s.title}
                  </h3>
                  <ArrowUpRight
                    size={20}
                    className="text-white/40 group-hover:text-[var(--av-primary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  />
                </div>
                <p className="text-sm text-white/55 leading-relaxed">
                  {s.blurb}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
};
