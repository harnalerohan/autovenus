import {
  ShieldCheck,
  Sparkles,
  Layers,
  Brush,
  Droplets,
  Bike,
  Lightbulb,
  Wrench,
} from "lucide-react";

export const BRAND = {
  name: "Auto Venus",
  full: "Auto Venus Detailing Studio",
  phone: "09028589512",
  phoneIntl: "+919028589512",
  whatsapp: "919028589512",
  address:
    "Shop No. 1, Pune - Mumbai Highway, beside Cars24, Jeevan Nagar, Tathawade, Pune, Pimpri-Chinchwad, Maharashtra 411033",
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tue – Sun", time: "10:30 AM – 8:00 PM" },
  ],
  maps: "https://maps.google.com/maps?q=Auto+Venus+Detailing+Studio+Tathawade+Pune&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Auto+Venus+Detailing+Studio+Tathawade+Pune",
};

export const PHOTOS = {
  bikeClose:
    "https://customer-assets-4nw71qhi.emergentagent.net/job_bb23ac17-c606-42ef-b391-0657acf3067e/artifacts/w79m5gmt_Screenshot_2026-08-08-16-52-19-47_3d9111e2d3171bf4882369f490c087b4.jpg.jpeg",
  interior:
    "https://customer-assets-4nw71qhi.emergentagent.net/job_bb23ac17-c606-42ef-b391-0657acf3067e/artifacts/9lpmpnnu_Screenshot_2026-08-08-16-52-06-98_3d9111e2d3171bf4882369f490c087b4.jpg.jpeg",
  camry:
    "https://customer-assets-4nw71qhi.emergentagent.net/job_bb23ac17-c606-42ef-b391-0657acf3067e/artifacts/viroby99_Screenshot_2026-08-08-16-51-46-78_3d9111e2d3171bf4882369f490c087b4.jpg.jpeg",
  bikeFull:
    "https://customer-assets-4nw71qhi.emergentagent.net/job_bb23ac17-c606-42ef-b391-0657acf3067e/artifacts/fjg67e16_Screenshot_2026-08-08-16-51-54-53_3d9111e2d3171bf4882369f490c087b4.jpg.jpeg",
  storefront:
    "https://customer-assets-4nw71qhi.emergentagent.net/job_bb23ac17-c606-42ef-b391-0657acf3067e/artifacts/mf2hwb1y_Screenshot_2026-08-08-16-51-35-12_3d9111e2d3171bf4882369f490c087b4.jpg.jpeg",
};

export const SERVICES = [
  {
    id: "ceramic-coating",
    title: "Ceramic Coating",
    icon: ShieldCheck,
    blurb:
      "A liquid glass shield that bonds to the paint — years of gloss, hydrophobic protection and effortless cleaning.",
    tag: "Protection",
  },
  {
    id: "graphene-coating",
    title: "Graphene Coating",
    icon: Sparkles,
    blurb:
      "Next-generation, self-healing graphene matrix. Higher slickness, lower water spots and superior heat resistance.",
    tag: "Signature",
  },
  {
    id: "ppf",
    title: "Paint Protection Film",
    icon: Layers,
    blurb:
      "Invisible, self-healing film that guards against stone chips, scratches and swirl marks on high-impact panels.",
    tag: "Armor",
  },
  {
    id: "paint-correction",
    title: "Paint Correction",
    icon: Brush,
    blurb:
      "Multi-stage machine polishing that erases swirls and oxidation to bring back a deep, mirror-like reflection.",
    tag: "Restore",
  },
  {
    id: "interior-detailing",
    title: "Interior Detailing",
    icon: Droplets,
    blurb:
      "Deep steam extraction, leather care and cabin sanitisation — a factory-fresh interior, seat to headliner.",
    tag: "Cabin",
  },
  {
    id: "car-wash",
    title: "Foam Wash & Care",
    icon: Droplets,
    blurb:
      "pH-neutral snow-foam wash with the two-bucket method — safe, swirl-free cleaning every single time.",
    tag: "Maintain",
  },
  {
    id: "motorcycle-detailing",
    title: "Motorcycle Detailing",
    icon: Bike,
    blurb:
      "Specialist coating and detailing for Royal Enfields and superbikes — chrome, tank and engine treated with care.",
    tag: "Two-wheel",
  },
  {
    id: "headlight-restoration",
    title: "Headlight Restoration",
    icon: Lightbulb,
    blurb:
      "Cut back yellowed, hazy lenses to crystal clarity for safer night driving and a sharper front end.",
    tag: "Clarity",
  },
  {
    id: "engine-bay",
    title: "Engine Bay Detailing",
    icon: Wrench,
    blurb:
      "Careful degrease and dress-down of the engine bay for a clean, showroom-ready look under the hood.",
    tag: "Detail",
  },
];

export const MANIFESTO = [
  {
    no: "01",
    title: "Precision",
    body: "Every panel is measured, prepped and corrected under controlled studio lighting. Nothing leaves until the reflection is perfect.",
  },
  {
    no: "02",
    title: "Protection",
    body: "We use Australian-made graphene and ceramic chemistry — real, lasting protection, not a quick wax that fades in weeks.",
  },
  {
    no: "03",
    title: "Passion",
    body: "Cars and motorcycles are treated like our own. Obsessive process, honest advice and a finish you will keep photographing.",
  },
];
