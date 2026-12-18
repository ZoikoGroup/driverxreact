import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { FONT_DISPLAY } from "./fonts";
import {
  GlobeIcon,
  HotspotIcon,
  MessageIcon,
  PlaneIcon,
  PulseIcon,
  WifiIcon,
} from "./icons";
import { DISCOUNT_PCT, PLANS } from "./offer-data";
import { Container, H2, YellowBar } from "./shared";

type Feature = {
  title: string;
  text: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const FEATURES: readonly Feature[] = [
  { title: "5–35 GB", text: "High-speed data, depending on plan", icon: WifiIcon },
  { title: "Unlimited 2G", text: "Data thereafter on every plan", icon: PulseIcon },
  { title: "1–20 GB hotspot", text: "Mobile hotspot, depending on plan", icon: HotspotIcon },
  {
    title: "Unlimited talk & text",
    text: "U.S. on Starter 5; U.S., Canada & Mexico on others",
    icon: MessageIcon,
  },
  { title: "100+ / 220+ countries", text: "Calls & texts, depending on plan", icon: GlobeIcon },
  { title: "Roaming", text: "International calls, texts & roaming on Power 25", icon: PlaneIcon },
];

export function Highlights() {
  return (
    <section
      aria-labelledby="highlights-title"
      className="relative isolate overflow-hidden py-16 lg:py-24"
    >
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[420px]">
        <Image
          src="/images/christmas-sale/features-faded-city-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#fff_100%)]" />
      </div>

      <Container>
        <div className="flex flex-col items-center text-center">
          <h2 id="highlights-title" className={H2}>
            {DISCOUNT_PCT}% off your first six paid months.
            <span className="block font-semibold text-[#5f6f7c]">
              Regular price from month 7.
            </span>
          </h2>
          <YellowBar className="mt-6" />
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {FEATURES.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-[18px] border border-[#e3e9ee] bg-white px-4 py-7 text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#eaf3f2] text-[#1e5b55]">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3
                className={`${FONT_DISPLAY} mt-4 text-[17px] font-bold leading-[1.25] text-[#13263a]`}
              >
                {title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#56677a]">
                {text}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <li
              key={plan.id}
              className="relative flex h-[240px] items-end overflow-hidden rounded-[18px] bg-[#13263a]"
            >
              <Image
                src={plan.tileImage}
                alt={plan.tileAlt}
                fill
                sizes="(min-width: 1280px) 275px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,33,51,0.92)_0%,rgba(15,33,51,0.1)_65%)]"
              />
              <div className="relative p-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#fcd018]">
                  {plan.shortName}
                </p>
                <p className={`${FONT_DISPLAY} text-[21px] font-bold text-white`}>
                  {plan.audience}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
