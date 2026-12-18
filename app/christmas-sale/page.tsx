import type { Metadata } from "next";
import { CtaBanner } from "./components/CtaBanner";
import { Faq } from "./components/Faq";
import { FONT_BODY, fontVariables } from "./components/fonts";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { HolidayOffer } from "./components/HolidayOffer";
import { HowItWorks } from "./components/HowItWorks";
import { OfferTerms } from "./components/OfferTerms";
import { PageMotion } from "./components/PageMotion";
import motionStyles from "./components/motion.module.css";
import { PlanStrip } from "./components/PlanStrip";
import { Pricing } from "./components/Pricing";
import { YearOneCost } from "./components/YearOneCost";

const TITLE = "Christmas Sale: 40% Off Driver Plans for 6 Months | DriverX Mobile";
const DESCRIPTION =
  "Get 40% off your first six paid months on selected DriverX Mobile monthly driver plans. Regular price from month 7. Offer ends 10 January 2027.";
const PAGE_URL = "https://driverxmobile.com/christmas-sale";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "DriverX Mobile",
    type: "website",
  },
};

export default function ChristmasSalePage() {
  return (
    <main
      id="main"
      className={`${fontVariables} ${FONT_BODY} ${motionStyles.root} overflow-x-clip bg-white text-[#13263a]`}
    >
      <PageMotion />
      <Hero />
      <PlanStrip />
      <Highlights />
      <HolidayOffer />
      <HowItWorks />
      <Pricing />
      <YearOneCost />
      <OfferTerms />
      <Faq />
      <CtaBanner />
    </main>
  );
}
