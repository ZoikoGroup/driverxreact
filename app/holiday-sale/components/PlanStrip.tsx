import Image from "next/image";
import Link from "next/link";
import { FONT_DISPLAY } from "./fonts";
import { ChevronRightIcon } from "./icons";
import { PLANS, introPrice, money } from "./offer-data";
import { Container, FOCUS_RING } from "./shared";

export function PlanStrip() {
  return (
    <section aria-labelledby="strip-title" className="bg-[#f3f5f6] py-10">
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-8">
          <div className="border-[#fcd018] lg:border-r-[3px] lg:pr-6 lg:text-right">
            <h2
              id="strip-title"
              className={`${FONT_DISPLAY} text-[20px] font-bold text-[#13263a]`}
            >
              Four driver plans
            </h2>
            <p className="text-[14px] leading-[1.5] text-[#56677a]">
              Intro prices shown for the first 6 paid months
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((plan) => (
              <li key={plan.id}>
                <Link
                  href="#plans"
                  className={`group flex h-full overflow-hidden rounded-[16px] bg-white shadow-[0_12px_30px_rgba(15,33,51,0.1)] transition-transform duration-150 hover:-translate-y-0.5 ${FOCUS_RING}`}
                >
                  <span className="flex w-[42px] shrink-0 items-center justify-center bg-[#13263a]">
                    <span
                      className={`${FONT_DISPLAY} -rotate-180 whitespace-nowrap text-[15px] font-semibold text-white [writing-mode:vertical-rl]`}
                    >
                      from{" "}
                      <span className="text-[19px] font-bold text-[#fcd018]">
                        {money(introPrice(plan))}
                      </span>
                      /mo
                    </span>
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="relative block h-[120px]">
                      <Image
                        src={plan.stripImage}
                        alt={plan.stripAlt}
                        fill
                        sizes="(min-width: 1280px) 176px, (min-width: 640px) 40vw, 80vw"
                        className="object-cover"
                      />
                    </span>
                    <span className="flex flex-1 flex-col p-4">
                      <span
                        className={`${FONT_DISPLAY} text-[17px] font-bold text-[#13263a]`}
                      >
                        {plan.name}
                      </span>
                      <span className="text-[13px] leading-[1.45] text-[#56677a]">
                        {plan.audience} · {plan.data}
                      </span>
                      <span className="mt-3 flex items-center gap-2 text-[14px] font-semibold text-[#1e5b55]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#fcd018] text-[#0f2133]">
                          <ChevronRightIcon className="h-3 w-3" strokeWidth={3} />
                        </span>
                        View plan
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
