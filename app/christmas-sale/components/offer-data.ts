/**
 * Single source of truth for the Christmas / holiday offer.
 * Every price on the page is derived from each plan's standard monthly price,
 * so changing a base price or the discount updates all sections at once.
 */

export const OFFER = {
  discount: 0.4,
  introMonths: 6,
  /** Campaign end, 23:59 local market time (interpreted in the visitor's local time zone). */
  endsAt: { year: 2027, monthIndex: 0, day: 10, hour: 23, minute: 59 },
  endsLong: "10 January 2027",
  endsShort: "10 Jan 2027",
} as const;

export const PLANS_HREF = "/prepaid-plans";
export const TERMS_HREF = "/terms-of-service-legal";

export type Plan = {
  id: string;
  shortName: string;
  name: string;
  audience: string;
  basePrice: number;
  data: string;
  hotspot: string;
  talkText: string;
  talkTextShort: string;
  international: string;
  internationalShort: string;
  roaming: boolean;
  stripImage: string;
  stripAlt: string;
  tileImage: string;
  tileAlt: string;
  featured?: boolean;
};

export const PLANS: readonly Plan[] = [
  {
    id: "starter-5",
    shortName: "Starter 5",
    name: "DriverX Starter 5",
    audience: "For lighter workweeks",
    basePrice: 16,
    data: "5 GB",
    hotspot: "1 GB",
    talkText: "Unlimited U.S. talk & text",
    talkTextShort: "U.S.",
    international: "Calls & texts to 100+ countries",
    internationalShort: "100+ countries",
    roaming: false,
    stripImage: "/images/christmas-sale/plan-starter-phone-on-desk.webp",
    stripAlt: "Smartphone resting on a laptop",
    tileImage: "/images/christmas-sale/tile-starter-phone-apps.webp",
    tileAlt: "Close-up of a smartphone home screen full of apps",
  },
  {
    id: "cruise-15",
    shortName: "Cruise 15",
    name: "DriverX Cruise 15",
    audience: "For regular gig drivers",
    basePrice: 38,
    data: "15 GB",
    hotspot: "5 GB",
    talkText: "Unlimited talk & text",
    talkTextShort: "U.S., Canada & Mexico",
    international: "Calls & texts to 100+ countries",
    internationalShort: "100+ countries",
    roaming: false,
    stripImage: "/images/christmas-sale/plan-cruise-black-muscle-car.webp",
    stripAlt: "Black muscle car parked on an open road",
    tileImage: "/images/christmas-sale/tile-cruise-suv-desert.webp",
    tileAlt: "White SUV on a desert road beside red rocks",
  },
  {
    id: "power-25",
    shortName: "Power 25",
    name: "DriverX Power 25",
    audience: "For multi-app workdays",
    basePrice: 57,
    data: "25 GB",
    hotspot: "15 GB",
    talkText: "Unlimited talk & text",
    talkTextShort: "U.S., Canada & Mexico",
    international: "International calls, texts & roaming",
    internationalShort: "International calls & texts",
    roaming: true,
    stripImage: "/images/christmas-sale/plan-power-silver-coupe.webp",
    stripAlt: "Silver coupe in a dark garage",
    tileImage: "/images/christmas-sale/tile-power-phone-in-hand.webp",
    tileAlt: "Hand holding a smartphone with apps on screen",
    featured: true,
  },
  {
    id: "unlimited",
    shortName: "Unlimited",
    name: "DriverX Unlimited",
    audience: "For full-time drivers",
    basePrice: 70,
    data: "35 GB",
    hotspot: "20 GB",
    talkText: "Unlimited talk & text",
    talkTextShort: "U.S., Canada & Mexico",
    international: "Calls & texts to 220+ countries",
    internationalShort: "220+ countries",
    roaming: false,
    stripImage: "/images/christmas-sale/plan-unlimited-driver-at-wheel.webp",
    stripAlt: "Driver with a hand on the steering wheel at dusk",
    tileImage: "/images/christmas-sale/tile-unlimited-city-aerial.webp",
    tileAlt: "Aerial view of a city skyline by the water",
  },
];

/** Work in cents so the displayed figures never pick up floating-point drift. */
const cents = (dollars: number) => Math.round(dollars * 100);

export function introPrice(plan: Plan) {
  return cents(plan.basePrice * (1 - OFFER.discount)) / 100;
}

export function yearOneTotal(plan: Plan) {
  const regularMonths = 12 - OFFER.introMonths;
  return (
    (cents(introPrice(plan)) * OFFER.introMonths +
      cents(plan.basePrice) * regularMonths) /
    100
  );
}

export function yearOneSaving(plan: Plan) {
  return (cents(plan.basePrice) * 12 - cents(yearOneTotal(plan))) / 100;
}

/** "$9.60" */
export function money(value: number) {
  return `$${value.toFixed(2)}`;
}

/** "$16" for whole dollars, "$9.60" otherwise. */
export function moneyShort(value: number) {
  return Number.isInteger(value) ? `$${value}` : money(value);
}

export const DISCOUNT_PCT = Math.round(OFFER.discount * 100);
/** Year-1 saving as a share of 12 full-price months (20% for 40% × 6 months). */
export const YEAR_ONE_SAVING_PCT = Math.round(
  ((OFFER.discount * OFFER.introMonths) / 12) * 100,
);

export const FEATURED_PLAN = PLANS.find((plan) => plan.featured) ?? PLANS[0];
