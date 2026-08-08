import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { BRAND } from "../../data/site";

export const FloatingCTA = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="fixed bottom-5 right-5 z-50 flex flex-col gap-3"
          data-testid="floating-ctas"
        >
          <a
            href={`https://wa.me/${BRAND.whatsapp}?text=Hi%20Auto%20Venus%2C%20I%27d%20like%20a%20detailing%20quote.`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-floating-button"
            aria-label="Chat on WhatsApp"
            className="pulse-green flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform duration-200"
          >
            <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current">
              <path d="M16.003 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.73 6.4L3.2 28.8l6.56-1.7a12.7 12.7 0 0 0 6.24 1.6h.01c7.06 0 12.8-5.74 12.8-12.8s-5.75-12.7-12.8-12.7zm0 23.04h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.56 10.56 0 0 1-1.62-5.64c0-5.85 4.76-10.6 10.62-10.6 2.84 0 5.5 1.1 7.5 3.11a10.55 10.55 0 0 1 3.11 7.5c0 5.85-4.76 10.6-10.61 10.6zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55l-.61-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.76.75.32 1.34.51 1.8.66.76.24 1.44.21 1.98.13.6-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
            </svg>
          </a>
          <a
            href={`tel:${BRAND.phoneIntl}`}
            data-testid="call-floating-button"
            aria-label="Call Auto Venus"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--av-primary)] text-black shadow-lg hover:scale-110 transition-transform duration-200"
          >
            <Phone size={24} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
