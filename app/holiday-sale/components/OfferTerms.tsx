import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { FONT_DISPLAY } from "./fonts";
import {
  CalendarIcon,
  CardIcon,
  ClockIcon,
  InfoIcon,
  TagIcon,
  XCircleIcon,
} from "./icons";
import { DISCOUNT_PCT, OFFER, TERMS_HREF, YEAR_ONE_SAVING_PCT } from "./offer-data";
import { ButtonLink, Container, SectionHead } from "./shared";

type Term = {
  title: string;
  text: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  caution?: boolean;
};

const TERMS: readonly Term[] = [
  {
    title: "First six paid months",
    text: `${DISCOUNT_PCT}% off on selected eligible new-customer monthly driver plans.`,
    icon: CalendarIcon,
  },
  {
    title: "Regular price from month 7",
    text: "Each plan's standard price is shown up front.",
    icon: TagIcon,
  },
  {
    title: "Billed monthly",
    text: "Yearly view is a cost summary, not an annual prepaid product.",
    icon: CardIcon,
  },
  {
    title: `Ends ${OFFER.endsShort}`,
    text: "23:59 local market time, subject to approved launch and eligibility.",
    icon: ClockIcon,
  },
  {
    title: "No stacking",
    text: "Can't be combined with other offers. No cash substitution or retroactive claims.",
    icon: XCircleIcon,
    caution: true,
  },
  {
    title: "Taxes, fees & restrictions",
    text: "Roaming, device, tax, fee and plan restrictions confirmed at checkout.",
    icon: InfoIcon,
    caution: true,
  },
];

export function OfferTerms() {
  return (
    <section
      id="offer-terms"
      aria-labelledby="terms-title"
      className="scroll-mt-20 py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <SectionHead
              id="terms-title"
              eyebrow="Offer terms"
              title="Good to know before you choose"
              description="The holiday discount is straightforward. Here is exactly what it covers — and what it doesn't."
            />

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {TERMS.map(({ title, text, icon: Icon, caution }) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-[16px] border border-[#e3e9ee] bg-white p-5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
                      caution ? "bg-[#fff6cf] text-[#8a6a00]" : "bg-[#eaf3f2] text-[#1e5b55]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[#13263a]">{title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.5] text-[#56677a]">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#plans" variant="green">
                Choose a plan
              </ButtonLink>
              <ButtonLink href={TERMS_HREF} variant="outline">
                Full terms &amp; conditions
              </ButtonLink>
            </div>
          </div>

          <div className="relative pb-10 pl-6 sm:pb-14 sm:pl-10">
            <div className="relative h-[420px] overflow-hidden rounded-[24px] bg-[#0f2133] sm:h-[520px]">
              <Image
                src="/images/christmas-sale/terms-orange-sports-car.webp"
                alt="Orange sports car parked in a dark forest"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="absolute right-0 top-6 max-w-[200px] rounded-[16px] bg-[#fcd018] px-5 py-4 text-[#0f2133] shadow-[0_16px_40px_rgba(15,33,51,0.25)] sm:-right-4">
              <p className={`${FONT_DISPLAY} text-[30px] font-bold leading-none`}>
                {YEAR_ONE_SAVING_PCT}%
              </p>
              <p className="mt-1 text-[13px] font-semibold leading-[1.35]">
                less across year 1 vs 12 full-price months
              </p>
            </div>

            <div className="absolute bottom-0 left-0 h-[130px] w-[180px] overflow-hidden rounded-[16px] border-[6px] border-white shadow-[0_16px_40px_rgba(15,33,51,0.25)] sm:h-[160px] sm:w-[220px]">
              <Image
                src="/images/christmas-sale/terms-aircraft-wing.webp"
                alt="View over an aircraft wing above the clouds"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
