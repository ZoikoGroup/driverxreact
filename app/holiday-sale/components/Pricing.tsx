"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { BuyPlanModal, type Plan as ApiPlan } from "../../components/BuyPlanModal";
import { EnquiryModal } from "../../components/EnquiryModal";
import { FONT_DISPLAY } from "./fonts";
import { ArrowRightIcon, CheckIcon, ClockIcon, InfoIcon } from "./icons";
import {
  DISCOUNT_PCT,
  OFFER,
  PLANS,
  PLANS_HREF,
  introPrice,
  money,
  moneyShort,
  yearOneSaving,
  yearOneTotal,
  type Plan,
} from "./offer-data";
import { Container, Eyebrow } from "./shared";

const CATEGORIES = [
  { id: "prepaid", label: "Prepaid", available: true },
  { id: "postpaid", label: "Postpaid", available: false },
  { id: "data", label: "Data-Only", available: false },
  { id: "fleet", label: "Business & Fleet", available: false },
] as const;

type CostView = "monthly" | "yearly";

/** Live plans for these cards come from the prepaid category (same source as /prepaid-plans). */
const PLANS_API_SLUG = "prepaid-plans";

const normalizeName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Find the live API plan for a sale card: by name, then by a unique regular price. */
function findApiPlan(plan: Plan, apiPlans: ApiPlan[]): ApiPlan | undefined {
  const active = apiPlans.filter((p) => p.is_active);
  const target = normalizeName(plan.name);
  const byName = active.find((p) => normalizeName(p.name) === target);
  if (byName) return byName;
  const byPrice = active.filter((p) => p.final_price === plan.basePrice);
  return byPrice.length === 1 ? byPrice[0] : undefined;
}

const COST_VIEWS: { id: CostView; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

const RING_DARK =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcd018]";

export function Pricing() {
  const [view, setView] = useState<CostView>("monthly");
  const router = useRouter();
  const plansRequest = useRef<Promise<ApiPlan[]> | null>(null);
  const [buyPlan, setBuyPlan] = useState<ApiPlan | null>(null);
  const [enquiryPlan, setEnquiryPlan] = useState<ApiPlan | null>(null);
  const [pendingPlan, setPendingPlan] = useState<string | null>(null);
  const [errorPlan, setErrorPlan] = useState<string | null>(null);

  const loadPlans = useCallback((): Promise<ApiPlan[]> => {
    if (!plansRequest.current) {
      plansRequest.current = fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/plans/v1/category/${PLANS_API_SLUG}`,
      )
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch plans");
          return res.json() as Promise<ApiPlan[]>;
        })
        .catch((err) => {
          plansRequest.current = null; // allow retry on next click
          throw err;
        });
    }
    return plansRequest.current;
  }, []);

  // Prefetch so a Choose click opens the checkout steps instantly.
  useEffect(() => {
    loadPlans().catch(() => {});
  }, [loadPlans]);

  const handleChoose = async (plan: Plan) => {
    setPendingPlan(plan.id);
    setErrorPlan(null);
    try {
      const apiPlans = await loadPlans();
      const match = findApiPlan(plan, apiPlans);
      if (match) {
        if (match.final_price === 0) setEnquiryPlan(match);
        else setBuyPlan(match); // SIM setup steps → /checkout, same as plan pages
      } else {
        // Plans loaded but this one isn't in the catalogue: let the user pick there.
        router.push(PLANS_HREF);
      }
    } catch {
      // Plans service unreachable: stay on the page and let the user retry.
      setErrorPlan(plan.id);
    } finally {
      setPendingPlan(null);
    }
  };

  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#0f2133] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden
        className="absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(51,138,131,0.35)_0%,rgba(51,138,131,0)_70%)]"
      />

      <Container>
        <Eyebrow tone="light">DriverX Mobile plans</Eyebrow>
        <h2
          id="plans-title"
          className={`${FONT_DISPLAY} mt-3 text-[36px] font-bold leading-[1.08] sm:text-[46px]`}
        >
          Choose your driver plan
        </h2>
        <p className="mt-4 max-w-[520px] text-[16px] leading-[1.65] text-white/75">
          Every plan includes high-speed data with unlimited 2G data thereafter.
          Switch to <strong className="text-white">Yearly</strong> to see what
          the first 12 months cost in total — still billed monthly.
        </p>

        <div className="mt-10 flex flex-col gap-4 rounded-[18px] border border-[#fcd018]/50 bg-[linear-gradient(90deg,rgba(252,208,24,0.12),rgba(252,208,24,0.02))] px-6 py-5 md:flex-row md:items-center">
          <p
            className={`${FONT_DISPLAY} shrink-0 text-[40px] font-bold leading-none text-[#fcd018]`}
          >
            {DISCOUNT_PCT}% OFF
          </p>
          <p className="text-[15px] leading-[1.5] text-white/85">
            <strong className="text-white">First 6 paid months</strong> on
            selected eligible new-customer monthly driver plans.
            <br className="hidden sm:block" /> Regular price starts in month 7.
          </p>
          <p className="flex items-center gap-2 text-[13px] text-white/70 md:ml-auto">
            <ClockIcon className="h-4 w-4 shrink-0 text-[#fcd018]" />
            Ends {OFFER.endsShort}, 23:59 local market time
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul aria-label="Plan category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) =>
              category.available ? (
                <li key={category.id}>
                  <span
                    aria-current="true"
                    className="inline-flex rounded-full bg-[#fcd018] px-6 py-3 text-[15px] font-semibold text-[#0f2133]"
                  >
                    {category.label}
                  </span>
                </li>
              ) : (
                <li key={category.id}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[15px] font-semibold text-white/85">
                    {category.label}
                    <span className="rounded bg-white/10 px-[6px] py-[2px] text-[10px] font-semibold tracking-[0.08em] text-white/60">
                      SOON
                    </span>
                  </span>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-3">
            <span id="cost-view-label" className="text-[14px] text-white/70">
              Cost view
            </span>
            <div
              role="group"
              aria-labelledby="cost-view-label"
              className="flex rounded-full border border-white/15 bg-white/5 p-1"
            >
              {COST_VIEWS.map((item) => {
                const selected = item.id === view;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setView(item.id)}
                    className={`rounded-full px-6 py-2 text-[15px] font-semibold transition-colors duration-150 ${RING_DARK} ${
                      selected
                        ? "bg-white text-[#0f2133]"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-4 text-[13px] text-white/55">
          Category tabs are a visual reference only; other categories appear
          once their catalogue is configured. The promotion applies only to
          selected eligible monthly driver plans.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              view={view}
              pending={pendingPlan === plan.id}
              error={errorPlan === plan.id}
              onChoose={() => handleChoose(plan)}
            />
          ))}
        </div>

        <div className="mt-10 flex gap-3 rounded-[18px] border border-white/10 bg-white/[0.04] px-6 py-5 text-[13px] leading-[1.65] text-white/70">
          <InfoIcon className="mt-[2px] h-4 w-4 shrink-0 text-[#fcd018]" />
          <p>
            <strong className="text-white">Offer details:</strong>{" "}
            {DISCOUNT_PCT}% off applies to the first six paid months on selected
            eligible new-customer monthly driver plans only; the regular monthly
            price applies from month 7. The Yearly view is a cost summary of 12
            months of monthly service — it is not an annual prepaid plan or an
            additional annual discount. Prices in USD and exclude taxes, fees and
            any other charges. Roaming, device, tax, fee and plan restrictions,
            eligibility and final pricing are subject to confirmation at
            checkout. No offer stacking, cash substitution or retroactive claims.
            Campaign ends {OFFER.endsLong} at 23:59 local market time.
          </p>
        </div>
      </Container>

      {buyPlan && <BuyPlanModal plan={buyPlan} onClose={() => setBuyPlan(null)} />}
      {enquiryPlan && <EnquiryModal plan={enquiryPlan} onClose={() => setEnquiryPlan(null)} />}
    </section>
  );
}

function PlanCard({
  plan,
  view,
  pending,
  error,
  onChoose,
}: {
  plan: Plan;
  view: CostView;
  pending: boolean;
  error: boolean;
  onChoose: () => void;
}) {
  const titleId = `plan-${plan.id}`;
  const featured = plan.featured ?? false;
  const intro = introPrice(plan);
  const base = moneyShort(plan.basePrice);
  const yearly = view === "yearly";

  return (
    <article
      aria-labelledby={titleId}
      className={`relative flex flex-col rounded-[20px] bg-white p-6 text-[#13263a] ${
        featured ? "ring-2 ring-[#338a83]" : ""
      }`}
    >
      {featured ? (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[6px] rounded-t-[20px] bg-[#fcd018]"
        />
      ) : null}

      <h3 id={titleId} className={`${FONT_DISPLAY} text-[23px] font-bold`}>
        {plan.name}
      </h3>
      <p className="text-[14px] text-[#56677a]">{plan.audience}</p>

      <p className="mt-4 w-fit rounded-full border border-[#f1d36a] bg-[#fff6cf] px-3 py-1 text-[12px] font-semibold text-[#6b5200]">
        {yearly ? "Year 1 total · billed monthly" : `${DISCOUNT_PCT}% off · 6 paid months`}
      </p>

      <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className={`${FONT_DISPLAY} text-[40px] font-bold leading-[1.1]`}>
          {yearly ? money(yearOneTotal(plan)) : money(intro)}
        </span>
        <span className="text-[15px] text-[#56677a]">{yearly ? "/year 1" : "/mo"}</span>
        <s className="text-[15px] text-[#8a98a6]">
          <span className="sr-only">was </span>
          {yearly ? moneyShort(plan.basePrice * 12) : base}
        </s>
      </p>

      {yearly ? (
        <>
          <p className="mt-1 text-[14px] font-semibold text-[#1e5b55]">
            You save {money(yearOneSaving(plan))} in year 1
          </p>
          <p className="text-[13px] text-[#56677a]">
            6 × {money(intro)} + 6 × {base}, billed monthly
          </p>
        </>
      ) : (
        <>
          <p className="mt-1 text-[14px] font-semibold text-[#1e5b55]">
            First 6 paid months
          </p>
          <p className="text-[13px] text-[#56677a]">
            Then <strong className="text-[#13263a]">{base}/mo</strong> from month 7
          </p>
        </>
      )}

      <div className="mt-6 rounded-[14px] bg-[#eaf3f2] px-4 py-4">
        <p className={`${FONT_DISPLAY} text-[28px] font-bold leading-none text-[#1e5b55]`}>
          {plan.data}
        </p>
        <p className="mt-1 text-[15px] font-semibold">high-speed data</p>
        <p className="text-[13px] text-[#56677a]">Unlimited 2G data thereafter</p>
      </div>

      <ul className="mt-5 flex flex-1 flex-col gap-3 border-t border-[#e3e9ee] pt-5 text-[14px]">
        <Feature text={`${plan.hotspot} mobile hotspot`} />
        <Feature
          text={plan.talkText}
          note={plan.talkTextShort === "U.S." ? undefined : plan.talkTextShort}
        />
        <Feature text={plan.international} />
      </ul>

      <button
        type="button"
        onClick={onChoose}
        disabled={pending}
        aria-busy={pending}
        className={`mt-6 flex w-full items-center justify-between rounded-full py-[6px] pl-6 pr-[6px] text-left text-[15px] font-semibold transition-[filter] duration-150 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#338a83] disabled:cursor-wait disabled:opacity-80 ${
          featured ? "bg-[#fcd018] text-[#0f2133]" : "bg-[#1e5b55] text-white"
        }`}
      >
        Choose {plan.shortName}
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0f2133]">
          {pending ? (
            <span
              aria-hidden
              className="h-4 w-4 animate-spin rounded-full border-2 border-[#0f2133] border-t-transparent"
            />
          ) : (
            <ArrowRightIcon className="h-4 w-4" />
          )}
        </span>
      </button>
      {error ? (
        <p role="alert" className="mt-2 text-center text-[13px] font-medium text-red-600">
          We couldn&apos;t load this plan right now. Please try again.
        </p>
      ) : null}
      <Link
        href={PLANS_HREF}
        className="mt-3 self-center text-[14px] font-semibold text-[#1e5b55] underline underline-offset-4"
      >
        View plan details
        <span className="sr-only"> for {plan.name}</span>
      </Link>
    </article>
  );
}

function Feature({ text, note }: { text: string; note?: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckIcon className="mt-[2px] h-4 w-4 shrink-0 text-[#338a83]" />
      <span>
        {text}
        {note ? (
          <span className="block text-[12px] text-[#56677a]">{note}</span>
        ) : null}
      </span>
    </li>
  );
}
