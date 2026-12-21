"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { fontVariables } from "../../holiday-sale/components/fonts";
import {
  DISCOUNT_PCT,
  OFFER,
  PLANS,
  introPrice,
  money,
  moneyShort,
} from "../../holiday-sale/components/offer-data";
import styles from "./HolidaySalePopup.module.css";

const SALE_HREF = "/holiday-sale";
const OPEN_DELAY_MS = 800;

const SALE_END = new Date(
  OFFER.endsAt.year,
  OFFER.endsAt.monthIndex,
  OFFER.endsAt.day,
  OFFER.endsAt.hour,
  OFFER.endsAt.minute,
  59,
);

const BULB_COLORS = ["#fcd018", "#5ccfc0", "#ff6b6b", "#ffffff", "#7cc4ff"];

/** Integer-hash randomness: same flakes on server and browser. */
function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const FLAKES = Array.from({ length: 26 }, (_, i) => {
  const duration = 6 + rand(i * 3 + 1) * 6;
  return {
    left: (rand(i * 3 + 2) * 100).toFixed(1),
    size: (2 + rand(i * 3 + 3) * 4).toFixed(1),
    duration: duration.toFixed(2),
    delay: (-rand(i * 7 + 5) * duration).toFixed(2),
    sway: (8 + rand(i * 11 + 4) * 18).toFixed(0),
  };
});

type Countdown = { days: number; hours: number; minutes: number; seconds: number };

function getCountdown(now: number): Countdown | null {
  const diff = SALE_END.getTime() - now;
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Holiday sale popup: opens on every home page visit until the offer ends.
 * Nothing is remembered between visits (no storage), so closing it only hides
 * it for the current view: a refresh, a new visit, client-side navigation back
 * to "/", or a Back/Forward restore from the browser's page cache shows it again.
 */
export default function HolidaySalePopup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const show = () => {
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
      if (Date.now() >= SALE_END.getTime()) return;
      setClosing(false);
      setNow(Date.now());
      openTimer.current = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
    };

    show();

    // Back/Forward cache (bfcache, used heavily by Safari on iOS and by Chrome
    // on Android) restores the page with its old state, popup closed. Reopen it.
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setOpen(false);
      show();
    };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [open]);

  const close = useCallback(() => {
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 320);
  }, []);

  // Scroll lock, Escape to close, initial focus.
  useEffect(() => {
    if (!open) return;
    // Lock both <html> and <body>: iOS Safari ignores overflow on <html> alone.
    const root = document.documentElement;
    const body = document.body;
    const prevOverflow = root.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open || now === null) return null;
  const countdown = getCountdown(now);
  if (!countdown) return null;

  return (
    <div
      className={`${fontVariables} ${styles.overlay} ${closing ? styles.overlayOut : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-popup-title"
        className={`${styles.card} ${closing ? styles.cardOut : ""}`}
      >
        {/* Twinkling string of lights */}
        <div className={styles.lights} aria-hidden>
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className={styles.bulb}
              style={
                {
                  "--bulb": BULB_COLORS[i % BULB_COLORS.length],
                  animationDelay: `${(i % 5) * 0.28}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className={styles.body}>
          {/* Visual side */}
          <div className={styles.visual}>
            <Image
              src="/images/christmas-sale/hero-yellow-sports-car.webp"
              alt="Yellow sports car on a city street at night"
              fill
              priority
              sizes="(min-width: 760px) 340px, 100vw"
              className={styles.visualImg}
            />
            <div className={styles.visualShade} aria-hidden />

            <div className={styles.snow} aria-hidden>
              {FLAKES.map((f, i) => (
                <span
                  key={i}
                  className={styles.flakeTrack}
                  style={
                    {
                      left: `${f.left}%`,
                      animationDuration: `${f.duration}s`,
                      animationDelay: `${f.delay}s`,
                    } as CSSProperties
                  }
                >
                  <span
                    className={styles.flake}
                    style={
                      {
                        width: `${f.size}px`,
                        height: `${f.size}px`,
                        "--sway": `${f.sway}px`,
                      } as CSSProperties
                    }
                  />
                </span>
              ))}
            </div>

            {/* Gift-tag badge */}
            <div className={styles.tag} aria-hidden>
              <span className={styles.tagHole} />
              <span className={styles.tagPct}>{DISCOUNT_PCT}%</span>
              <span className={styles.tagOff}>OFF</span>
              <span className={styles.tagSub}>{OFFER.introMonths} months</span>
            </div>

            <div className={styles.visualFoot}>
              <span className={styles.visualFootTitle}>Holiday Sale</span>
              <span className={styles.visualFootDate}>Ends {OFFER.endsShort}</span>
            </div>
          </div>

          {/* Content side */}
          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <span className={styles.liveDot} />
              Holiday Sale is live
            </span>

            <h2 id="holiday-popup-title" className={styles.title}>
              Unwrap <span className={styles.titleAccent}>{DISCOUNT_PCT}% off</span>
              <br />
              your first {OFFER.introMonths} months.
            </h2>

            <p className={styles.lede}>
              Selected eligible DriverX driver plans. Regular monthly price
              starts in month {OFFER.introMonths + 1}.
            </p>

            <div className={styles.countdownWrap}>
              <span className={styles.countdownLabel}>Offer ends in</span>
              <div className={styles.countdown} role="timer" aria-live="off">
                {(
                  [
                    ["Days", countdown.days],
                    ["Hrs", countdown.hours],
                    ["Min", countdown.minutes],
                    ["Sec", countdown.seconds],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label} className={styles.unit}>
                    <span className={styles.unitValue}>{pad(value)}</span>
                    <span className={styles.unitLabel}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <ul className={styles.plans}>
              {PLANS.map((plan) => (
                <li key={plan.id} className={`${styles.plan} ${plan.featured ? styles.planFeatured : ""}`}>
                  <span className={styles.planName}>
                    {plan.shortName}
                    <small>{plan.data}</small>
                  </span>
                  <span className={styles.planPrice}>
                    {money(introPrice(plan))}
                    <small>/mo</small>
                    <s>{moneyShort(plan.basePrice)}</s>
                  </span>
                </li>
              ))}
            </ul>

            <Link href={SALE_HREF} onClick={close} className={styles.cta}>
              <span>Shop the Holiday Sale</span>
              <span className={styles.ctaArrow} aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>

            <button type="button" onClick={close} className={styles.later}>
              Maybe later
            </button>

            <p className={styles.fine}>
              New customers on selected monthly driver plans. Plus taxes and
              fees. Ends {OFFER.endsLong}, 23:59 local time.
            </p>
          </div>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={close}
          aria-label="Close offer"
          className={styles.close}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
