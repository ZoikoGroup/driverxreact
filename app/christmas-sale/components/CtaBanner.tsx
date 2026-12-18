import Image from "next/image";
import { FONT_DISPLAY } from "./fonts";
import { DISCOUNT_PCT, OFFER } from "./offer-data";
import { ButtonLink, Container } from "./shared";

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="py-16 lg:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#13263a] px-8 py-14 sm:px-14">
          <Image
            src="/images/christmas-sale/cta-night-sky-mountains.webp"
            alt=""
            fill
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="-z-10 object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(19,38,58,0.92)_0%,rgba(30,91,85,0.65)_60%,rgba(19,38,58,0.35)_100%)]"
          />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[620px]">
              <h2
                id="cta-title"
                className={`${FONT_DISPLAY} text-[32px] font-bold leading-[1.1] text-white sm:text-[40px]`}
              >
                Get <span className="text-[#fcd018]">{DISCOUNT_PCT}% off</span>{" "}
                your first six paid months.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/80">
                Selected eligible new-customer monthly driver plans. Regular
                price from month 7. Offer ends {OFFER.endsLong}.
              </p>
            </div>
            <ButtonLink href="#plans" arrow>
              Choose your plan
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
