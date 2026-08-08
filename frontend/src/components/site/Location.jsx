import { motion } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { BRAND } from "../../data/site";

export const Location = () => {
  return (
    <section
      id="visit"
      className="relative bg-[#080808] border-t border-white/10 py-24 md:py-32"
      data-testid="location-section"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-[var(--av-primary)] font-bold mb-4">
            [ Visit us ]
          </p>
          <h2 className="font-display uppercase text-5xl md:text-6xl leading-[0.9] mb-10">
            Drop by the
            <br />
            studio
          </h2>

          <div className="space-y-7">
            <div className="flex gap-4" data-testid="location-address">
              <MapPin className="text-[var(--av-primary)] shrink-0 mt-1" size={22} />
              <div>
                <p className="text-sm uppercase tracking-widest text-white/40 mb-1">
                  Address
                </p>
                <p className="text-base md:text-lg leading-relaxed text-white/85 max-w-md">
                  {BRAND.address}
                </p>
              </div>
            </div>

            <div className="flex gap-4" data-testid="location-hours">
              <Clock className="text-[var(--av-primary)] shrink-0 mt-1" size={22} />
              <div>
                <p className="text-sm uppercase tracking-widest text-white/40 mb-1">
                  Hours
                </p>
                {BRAND.hours.map((h) => (
                  <p key={h.day} className="text-base md:text-lg text-white/85">
                    <span className="inline-block w-28 text-white/50">
                      {h.day}
                    </span>
                    <span
                      className={
                        h.time === "Closed"
                          ? "text-red-400"
                          : "text-[var(--av-primary)] font-semibold"
                      }
                    >
                      {h.time}
                    </span>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={`tel:${BRAND.phoneIntl}`}
                data-testid="location-call-button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--av-primary)] text-black px-7 py-4 text-sm font-bold hover:bg-white transition-colors duration-200"
              >
                <Phone size={17} /> {BRAND.phone}
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=Hi%20Auto%20Venus%2C%20I%27d%20like%20to%20book%20a%20detailing%20slot.`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-whatsapp-button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold hover:bg-[#25D366] hover:border-[#25D366] hover:text-black transition-colors duration-200"
              >
                <MessageCircle size={17} /> WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl border border-white/10 min-h-[380px] lg:min-h-full"
        >
          <iframe
            title="Auto Venus Detailing Studio location"
            src={BRAND.maps}
            className="absolute inset-0 h-full w-full grayscale contrast-125 invert-[0.92] hue-rotate-180"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            data-testid="location-map"
          />
        </motion.div>
      </div>
    </section>
  );
};
