import Image from "next/image";
import { FONT_DISPLAY } from "./fonts";
import {
  DISCOUNT_PCT,
  PLANS,
  YEAR_ONE_SAVING_PCT,
  introPrice,
  money,
  yearOneSaving,
} from "./offer-data";
import { Container, SectionHead } from "./shared";

const EXAMPLE = PLANS.find((plan) => plan.id === "cruise-15") ?? PLANS[0];

const STEPS = [
  {
    text: `Pick one of the selected eligible new-customer monthly driver plans: ${PLANS.map(
      (plan) => plan.shortName,
    )
      .join(", ")
      .replace(/, ([^,]*)$/, " or $1")}.`,
    chip: `Example: ${EXAMPLE.name}`,
  },
  {
    text: `Pay ${DISCOUNT_PCT}% less for your first six paid months — the base price × ${(
      1 - DISCOUNT_PCT / 100
    ).toFixed(2)}.`,
    chip: `Months 1–6: ${money(introPrice(EXAMPLE))}/mo`,
  },
  {
    text: `From month 7, the regular monthly price applies. Across year 1 you pay ${YEAR_ONE_SAVING_PCT}% less than 12 months at full price.`,
    chip: `Month 7 onward: ${money(EXAMPLE.basePrice)}/mo · Year 1 saving ${money(
      yearOneSaving(EXAMPLE),
    )}`,
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="py-16 lg:py-24">
      <Container>
        <SectionHead
          id="how-title"
          eyebrow="How it works"
          title="How the discount works"
          description={`Three simple stages, all billed monthly. The example uses ${EXAMPLE.name} at its $${EXAMPLE.basePrice}/mo standard price.`}
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div className="relative h-[300px] overflow-hidden rounded-[24px] bg-[#0f2133] sm:h-[460px]">
            <Image
              src="/images/christmas-sale/how-it-works-silver-hypercar.webp"
              alt="Silver hypercar with its headlights on at night"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>

          <ol className="flex flex-col gap-8">
            {STEPS.map((step, index) => (
              <li key={step.chip} className="flex gap-5">
                <span
                  aria-hidden
                  className={`${FONT_DISPLAY} flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#13263a] text-[22px] font-bold text-[#fcd018]`}
                >
                  {index + 1}
                </span>
                <div>
                  <h3
                    className={`${FONT_DISPLAY} flex items-center gap-3 text-[21px] font-bold text-[#13263a]`}
                  >
                    Step {index + 1}
                    <span aria-hidden className="h-[3px] w-9 rounded-full bg-[#fcd018]" />
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[#4b5d6e]">
                    {step.text}
                  </p>
                  <p className="mt-3 w-fit rounded-full bg-[#eaf3f2] px-4 py-2 text-[13px] font-semibold text-[#1e5b55]">
                    {step.chip}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
