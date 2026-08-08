import { Phone, MessageCircle } from "lucide-react";
import { BRAND } from "../../data/site";

export const Footer = () => {
  return (
    <footer
      className="relative bg-[#050505] pt-20 pb-10 overflow-hidden"
      data-testid="site-footer"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row justify-between gap-12 pb-16 border-b border-white/10">
          <div className="max-w-md">
            <p className="font-display text-4xl md:text-5xl leading-none mb-4">
              <span className="text-[var(--av-primary)]">AUTO</span> VENUS
            </p>
            <p className="text-white/55 leading-relaxed">
              Premium auto & motorcycle detailing studio in Tathawade, Pune.
              Ceramic, graphene, PPF and interior restoration done right.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`tel:${BRAND.phoneIntl}`}
              className="inline-flex items-center gap-3 text-lg text-white/85 hover:text-[var(--av-primary)] transition-colors duration-200"
              data-testid="footer-phone"
            >
              <Phone size={18} /> {BRAND.phone}
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-lg text-white/85 hover:text-[#25D366] transition-colors duration-200"
              data-testid="footer-whatsapp"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <p className="text-sm text-white/40 max-w-xs mt-2">{BRAND.address}</p>
          </div>
        </div>

        <p className="font-display uppercase text-[16vw] leading-[0.8] text-stroke pointer-events-none select-none mt-10 -mb-4">
          Auto Venus
        </p>

        <div className="flex flex-col md:flex-row justify-between gap-3 text-xs text-white/40 pt-8">
          <p>© {new Date().getFullYear()} Auto Venus Detailing Studio. All rights reserved.</p>
          <p>Mon closed · Tue–Sun 10:30 AM – 8:00 PM</p>
        </div>
      </div>
    </footer>
  );
};
