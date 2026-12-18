import Image from "next/image";
import { Countdown } from "./Countdown";
import { FONT_DISPLAY } from "./fonts";
import { CheckIcon } from "./icons";
import {
  DISCOUNT_PCT,
  FEATURED_PLAN,
  OFFER,
  introPrice,
  money,
  moneyShort,
} from "./offer-data";
import { Snowfall } from "./PageMotion";
import { ButtonLink, Container } from "./shared";

const HIGHLIGHTS = [
  "Billed monthly",
  "Plans from 5 GB to 35 GB high-speed data",
  "Unlimited 2G data thereafter",
] as const;

export function Hero() {
  const plan = FEATURED_PLAN;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#0f2133] py-20 lg:flex lg:min-h-[760px] lg:items-center lg:py-24"
    >
      <Image
        src="/images/christmas-sale/hero-yellow-sports-car.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,33,51,0.95)_0%,rgba(15,33,51,0.82)_45%,rgba(15,33,51,0.35)_100%)]"
      />
      <Snowfall />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16">
          <div className="flex flex-col items-start">
            <p className="flex flex-wrap items-center gap-3 rounded-full border border-white/20 bg-white/5 py-[6px] pl-[6px] pr-4 text-[14px] text-white backdrop-blur-sm">
              <span className="rounded-full bg-[#fcd018] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0f2133]">
                Holiday offer
              </span>
              Selected eligible new-customer monthly driver plans
            </p>

            <h1
              id="hero-title"
              className={`${FONT_DISPLAY} mt-6 text-[44px] font-bold uppercase leading-[0.98] text-white sm:text-[62px] lg:text-[72px]`}
            >
              Mobile plans
              <br />
              for drivers.
              <br />
              <span className="text-[#fcd018]">{DISCOUNT_PCT}% off</span>{" "}
              <span className="text-[#5ccfc0]">{OFFER.introMonths} months.</span>
            </h1>

            <p className="mt-6 max-w-[520px] text-[17px] leading-[1.6] text-white/80">
              Get {DISCOUNT_PCT}% off your first six paid months on selected
              eligible DriverX Mobile monthly driver plans. Your plan&apos;s
              regular monthly price starts in month 7.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#plans" arrow>
                Compare driver plans
              </ButtonLink>
              <ButtonLink href="#year-one" variant="ghost">
                See year-1 cost breakdown
              </ButtonLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[14px] text-white/80"
                >
                  <CheckIcon className="h-4 w-4 shrink-0 text-[#fcd018]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <article
            aria-labelledby="featured-plan-title"
            className="overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
          >
            <div className="relative h-[190px]">
              <Image
                src="/images/christmas-sale/hero-featured-city-skyline.webp"
                alt="City streets between tall buildings at sunrise"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#fcd018] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0f2133]">
                Featured plan
              </span>
            </div>

            <div className="p-6">
              <h2
                id="featured-plan-title"
                className={`${FONT_DISPLAY} text-[22px] font-bold text-[#13263a]`}
              >
                {plan.name}
              </h2>
              <p className="text-[14px] text-[#56677a]">
                {plan.audience} · {plan.data} high-speed data
              </p>

              <p className="mt-4 flex items-baseline gap-2">
                <span
                  className={`${FONT_DISPLAY} text-[48px] font-bold leading-none text-[#1e5b55]`}
                >
                  {money(introPrice(plan))}
                </span>
                <span className="text-[15px] text-[#56677a]">/mo</span>
                <s className="text-[15px] text-[#8a98a6]">
                  <span className="sr-only">was </span>
                  {moneyShort(plan.basePrice)}
                </s>
              </p>
              <p className="mt-2 text-[13px] text-[#56677a]">
                First 6 paid months. Then{" "}
                <strong className="text-[#13263a]">
                  {moneyShort(plan.basePrice)}/mo
                </strong>{" "}
                from month 7.
              </p>

              <div className="mt-5">
                <Countdown />
              </div>
              <p className="mt-3 text-[12px] text-[#56677a]">
                Campaign ends {OFFER.endsLong} at 23:59 local market time.
              </p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
