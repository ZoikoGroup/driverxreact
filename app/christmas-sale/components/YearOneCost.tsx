import Image from "next/image";
import type { ReactNode } from "react";
import { FONT_DISPLAY } from "./fonts";
import { CheckIcon } from "./icons";
import {
  DISCOUNT_PCT,
  PLANS,
  YEAR_ONE_SAVING_PCT,
  introPrice,
  money,
  moneyShort,
  yearOneSaving,
  yearOneTotal,
  type Plan,
} from "./offer-data";
import { Container, SectionHead } from "./shared";

const MULTIPLIER = (1 - DISCOUNT_PCT / 100).toFixed(2);

const METHOD = [
  { label: "Months 1–6", text: `Base price × ${MULTIPLIER} each month` },
  { label: "Months 7–12", text: "Base price each month" },
  {
    label: "Year 1 total",
    text: "(6 × intro price) + (6 × regular price) = 9.6 × base",
  },
  {
    label: "Year 1 saving",
    text: `2.4 × base — ${YEAR_ONE_SAVING_PCT}% versus 12 full-price months`,
  },
];

type CompareRow = {
  label: string;
  cell: (plan: Plan) => ReactNode;
};

const COMPARE_ROWS: readonly CompareRow[] = [
  {
    label: "Intro price (months 1–6)",
    cell: (plan) => (
      <>
        <span className={`${FONT_DISPLAY} block text-[20px] font-bold text-[#1e5b55]`}>
          {money(introPrice(plan))}
        </span>
        <span className="text-[12px] text-[#56677a]">
          was {moneyShort(plan.basePrice)}/mo
        </span>
      </>
    ),
  },
  { label: "From month 7", cell: (plan) => `${moneyShort(plan.basePrice)}/mo` },
  { label: "High-speed data", cell: (plan) => plan.data },
  { label: "After high-speed data", cell: () => "Unlimited 2G" },
  { label: "Mobile hotspot", cell: (plan) => plan.hotspot },
  { label: "Unlimited talk & text", cell: (plan) => plan.talkTextShort },
  { label: "International calls & texts", cell: (plan) => plan.internationalShort },
  {
    label: "International roaming",
    cell: (plan) =>
      plan.roaming ? (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#eaf3f2] text-[#1e5b55]">
          <CheckIcon className="h-[14px] w-[14px]" strokeWidth={3} />
          <span className="sr-only">Included</span>
        </span>
      ) : (
        <span className="text-[#9aa7b2]">Not listed</span>
      ),
  },
];

export function YearOneCost() {
  return (
    <section
      id="year-one"
      aria-labelledby="year-one-title"
      className="scroll-mt-20 bg-[#f7f9fa] py-16 lg:py-24"
    >
      <Container>
        <SectionHead
          id="year-one-title"
          eyebrow="Monthly vs yearly"
          title="Your first-year cost, in full"
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside
            aria-labelledby="method-title"
            className="overflow-hidden rounded-[24px] bg-[#13263a] text-white"
          >
            <div className="relative h-[200px]">
              <Image
                src="/images/christmas-sale/calc-paying-with-phone.webp"
                alt="Customer paying with a smartphone at a shop counter"
                fill
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <h3 id="method-title" className={`${FONT_DISPLAY} text-[26px] font-bold`}>
                How we calculate it
              </h3>
              <p className="mt-3 text-[14px] leading-[1.6] text-white/70">
                6 months at {DISCOUNT_PCT}% off + 6 months at the standard
                price, billed monthly. Figures exclude taxes, fees and any other
                charges.
              </p>
              <dl className="mt-6 flex flex-col gap-3">
                {METHOD.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 rounded-[12px] bg-white/[0.06] px-4 py-3"
                  >
                    <dt className={`${FONT_DISPLAY} text-[15px] font-bold text-[#fcd018]`}>
                      {row.label}
                    </dt>
                    <dd className="text-[14px] leading-[1.5] text-white/85">{row.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(15,33,51,0.08)] sm:p-8">
            <h3 className={`${FONT_DISPLAY} text-[24px] font-bold text-[#13263a]`}>
              Discount calculations by plan
            </h3>
            <p className="mt-1 text-[14px] text-[#56677a]">
              All amounts in USD, billed monthly.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <caption className="sr-only">
                  Year-one cost and saving for each driver plan
                </caption>
                <thead>
                  <tr className="bg-[#f1f4f6] text-[12px] uppercase tracking-[0.06em] text-[#56677a]">
                    {["Plan", "Standard/mo", "Months 1–6", "Months 7–12", "Year 1 total", "Year 1 saving"].map(
                      (heading, index, all) => (
                        <th
                          key={heading}
                          scope="col"
                          className={`px-4 py-3 font-semibold ${index === 0 ? "rounded-l-[10px]" : ""} ${
                            index === all.length - 1 ? "rounded-r-[10px]" : ""
                          }`}
                        >
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {PLANS.map((plan) => (
                    <tr
                      key={plan.id}
                      className={`border-b border-[#e3e9ee] last:border-b-0 ${
                        plan.featured ? "bg-[#f7faf9]" : ""
                      }`}
                    >
                      <th scope="row" className="px-4 py-5 font-bold text-[#13263a]">
                        {plan.shortName}
                      </th>
                      <td className="px-4 py-5 text-[#4b5d6e]">{money(plan.basePrice)}</td>
                      <td className="px-4 py-5 font-bold text-[#1e5b55]">
                        {money(introPrice(plan))}/mo
                      </td>
                      <td className="px-4 py-5 text-[#4b5d6e]">{money(plan.basePrice)}/mo</td>
                      <td className="px-4 py-5 font-bold text-[#1e5b55]">
                        {money(yearOneTotal(plan))}
                      </td>
                      <td className="px-4 py-5">
                        <span className="rounded-[6px] bg-[#fff3c4] px-2 py-1 font-bold text-[#6b5200]">
                          {money(yearOneSaving(plan))}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-[12px] text-[#56677a]">
              Calculations assume each plan is approved as eligible for the
              promotion. Excludes taxes, fees and other charges.
            </p>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto rounded-[24px] bg-white shadow-[0_20px_50px_rgba(15,33,51,0.08)]">
          <table className="w-full min-w-[880px] border-collapse text-center text-[14px]">
            <caption className="sr-only">Compare driver plans</caption>
            <thead>
              <tr className="bg-[#13263a] text-white">
                <th scope="col" className="px-6 py-6 text-left text-[14px] font-semibold">
                  Compare plans
                </th>
                {PLANS.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className={`relative px-4 py-6 font-normal ${plan.featured ? "bg-[#1e5b55]" : ""}`}
                  >
                    {plan.featured ? (
                      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[#fcd018]" />
                    ) : null}
                    <span className={`${FONT_DISPLAY} block text-[20px] font-bold`}>
                      {plan.shortName}
                    </span>
                    <span className="block text-[12px] text-white/70">{plan.audience}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label} className="border-b border-[#e3e9ee] last:border-b-0">
                  <th scope="row" className="px-6 py-5 text-left font-semibold text-[#13263a]">
                    {row.label}
                  </th>
                  {PLANS.map((plan) => (
                    <td
                      key={plan.id}
                      className={`px-4 py-5 text-[#3c4d5d] ${plan.featured ? "bg-[#f1f7f6]" : ""}`}
                    >
                      {row.cell(plan)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
