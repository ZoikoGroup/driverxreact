import Image from "next/image";
import { FONT_DISPLAY } from "./fonts";
import { DISCOUNT_PCT, OFFER } from "./offer-data";
import { ButtonLink, Container, Eyebrow, H2, YellowBar } from "./shared";

const FACTS = [`${DISCOUNT_PCT}% off`, "First 6 paid months", "Billed monthly"];

export function HolidayOffer() {
  return (
    <section aria-labelledby="offer-title" className="py-16 lg:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_rgba(15,33,51,0.12)] lg:grid-cols-2">
          <div className="flex flex-col gap-3 p-8 sm:p-12">
            <Eyebrow>Holiday sales &amp; promotions</Eyebrow>
            <h2 id="offer-title" className={H2}>
              The DriverX holiday offer
            </h2>
            <YellowBar className="mt-2" />

            <p className="mt-4 text-[16px] leading-[1.7] text-[#4b5d6e]">
              Take{" "}
              <strong className="text-[#13263a]">
                {DISCOUNT_PCT}% off the first six paid months
              </strong>{" "}
              on selected eligible new-customer monthly driver plans. From month
              7, you pay the plan&apos;s regular monthly price. Your plan stays
              billed monthly the whole time — there&apos;s no annual prepayment
              and no 12-month contract assumed.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#4b5d6e]">
              The consumer campaign ends{" "}
              <strong className="text-[#13263a]">
                {OFFER.endsLong} at 23:59
              </strong>{" "}
              local market time, subject to the actual approved launch and
              eligibility. Standard prices from month 7 are shown on every plan,
              and roaming, device, tax, fee and plan restrictions are confirmed
              at checkout.
            </p>

            <ul className="mt-2 flex flex-wrap items-center text-[14px] text-[#56677a]">
              {FACTS.map((fact, index) => (
                <li
                  key={fact}
                  className={index > 0 ? "border-l border-[#d5dde3] pl-4 ml-4" : ""}
                >
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="#plans" variant="green">
                Choose a plan
              </ButtonLink>
              <ButtonLink href="#offer-terms" variant="outline">
                Read offer terms
              </ButtonLink>
            </div>
          </div>

          <div className="relative min-h-[360px] bg-[#0f2133]">
            <Image
              src="/images/christmas-sale/offer-black-sedan-dusk.webp"
              alt="Black sports sedan driving at dusk"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-[16px] bg-[#13263a]/95 px-6 py-4 sm:left-auto sm:max-w-[380px]">
              <span
                className={`${FONT_DISPLAY} text-[44px] font-bold leading-none text-[#fcd018]`}
              >
                {DISCOUNT_PCT}%
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-white">
                  Off months 1–6
                </span>
                <span className="block text-[13px] text-white/70">
                  Selected eligible monthly driver plans
                </span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
