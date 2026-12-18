"use client";

import Image from "next/image";
import { useState } from "react";
import { PlusIcon } from "./icons";
import {
  DISCOUNT_PCT,
  OFFER,
  PLANS,
  YEAR_ONE_SAVING_PCT,
  money,
  yearOneSaving,
} from "./offer-data";
import { Container, SectionHead } from "./shared";

const listPlans = (format: (plan: (typeof PLANS)[number]) => string) =>
  PLANS.map(format)
    .join(", ")
    .replace(/, ([^,]*)$/, " and $1");

const FAQ_ITEMS = [
  {
    id: "discount",
    question: "How much is the discount, and for how long?",
    answer: `${DISCOUNT_PCT}% off the first six paid months on selected eligible new-customer monthly driver plans. The regular monthly price starts in month 7.`,
  },
  {
    id: "yearly",
    question: "Is the Yearly view an annual plan?",
    answer:
      "No. The Yearly view is a cost summary of 12 months of monthly service. Every plan stays billed monthly — there's no annual prepayment and no additional annual discount.",
  },
  {
    id: "saving",
    question: "How much do I save in year 1?",
    answer: `${YEAR_ONE_SAVING_PCT}% versus 12 full-price months: ${listPlans(
      (plan) => `${money(yearOneSaving(plan))} on ${plan.shortName}`,
    )}, before taxes and fees.`,
  },
  {
    id: "combine",
    question: "Can I combine it with other offers?",
    answer:
      "No. The holiday discount can't be combined with other offers, and there's no cash substitution or retroactive claims.",
  },
  {
    id: "ends",
    question: "When does the offer end?",
    answer: `The consumer campaign ends ${OFFER.endsLong} at 23:59 local market time, subject to the actual approved launch and eligibility.`,
  },
  {
    id: "after-data",
    question: "What happens after my high-speed data?",
    answer: `Every plan keeps you online with unlimited 2G data once your high-speed allowance is used: ${listPlans(
      (plan) => `${plan.data} on ${plan.shortName}`,
    )}.`,
  },
] as const;

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section aria-labelledby="faq-title" className="bg-[#f7f9fa] py-16 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHead id="faq-title" eyebrow="FAQ" title="Questions about the offer" />
            <div className="relative mt-8 hidden h-[300px] overflow-hidden rounded-[24px] bg-[#13263a] sm:block">
              <Image
                src="/images/christmas-sale/faq-blue-coupe.webp"
                alt="Blue coupe parked outside a building entrance"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const open = item.id === openId;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              return (
                <li
                  key={item.id}
                  className="rounded-[16px] border border-[#e3e9ee] bg-white"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className="flex w-full items-center justify-between gap-6 rounded-[16px] px-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#338a83]"
                    >
                      <span className="text-[16px] font-bold text-[#13263a]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-150 ${
                          open ? "bg-[#fcd018] text-[#0f2133]" : "bg-[#eaf3f2] text-[#1e5b55]"
                        }`}
                      >
                        <PlusIcon
                          className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-45" : ""}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!open}
                    className="px-6 pb-6 text-[15px] leading-[1.65] text-[#4b5d6e]"
                  >
                    {item.answer}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
