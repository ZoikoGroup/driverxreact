"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./motion.module.css";


const MIN_LOADER_MS = 650;
const MAX_LOADER_MS = 2200;

/** Festive loading screen; also used by the route's loading.tsx. */
export function SaleLoader({ hiding = false }: { hiding?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`${styles.loader} ${hiding ? styles.loaderHide : ""}`}
    >
      <div className={styles.loaderGift} aria-hidden>
        <span className={styles.loaderSpark} />
        <svg viewBox="0 0 64 64">
          <rect x="10" y="28" width="44" height="30" rx="4" fill="#1e5b55" />
          <rect x="28" y="28" width="8" height="30" fill="#fcd018" />
          <g className={styles.loaderLid}>
            <rect x="6" y="18" width="52" height="12" rx="3" fill="#338a83" />
            <rect x="28" y="18" width="8" height="12" fill="#fcd018" />
            <path
              d="M32 18c-4-8-14-10-14-3 0 4 8 3 14 3zm0 0c4-8 14-10 14-3 0 4-8 3-14 3z"
              fill="#fcd018"
            />
          </g>
        </svg>
      </div>
      <p className={styles.loaderTitle}>
        DriverX <span>Christmas Sale</span>
      </p>
      <div className={styles.loaderBar} aria-hidden />
      <p className={styles.loaderHint}>Unwrapping your holiday deals…</p>
    </div>
  );
}

/**
 * Snowfall: integer-hash randomness, so the server and browser render the
 * same flakes (no hydration mismatch) without visible patterns.
 */
function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

type Layer = "far" | "mid" | "near";

const LAYERS: { layer: Layer; count: number; size: [number, number]; fall: [number, number] }[] = [
  { layer: "far", count: 46, size: [1.5, 3], fall: [16, 26] },
  { layer: "mid", count: 30, size: [3, 5], fall: [11, 17] },
  { layer: "near", count: 12, size: [6, 10], fall: [7, 11] },
];

const FLAKES = LAYERS.flatMap(({ layer, count, size, fall }, li) =>
  Array.from({ length: count }, (_, i) => {
    const r = (n: number) => rand(li * 1000 + i * 17 + n * 7919);
    const duration = fall[0] + r(3) * (fall[1] - fall[0]);
    return {
      layer,
      // Near layer: every other flake is a real six-arm snowflake shape.
      shape: layer === "near" && i % 2 === 0,
      left: (r(1) * 100).toFixed(2),
      size: (size[0] + r(2) * (size[1] - size[0])).toFixed(1),
      duration: duration.toFixed(2),
      delay: (-r(4) * duration).toFixed(2),
      sway: (10 + r(5) * 30).toFixed(0),
      swayTime: (2.5 + r(6) * 3).toFixed(2),
      opacity: (layer === "far" ? 0.35 + r(7) * 0.3 : 0.6 + r(7) * 0.4).toFixed(2),
    };
  }),
);

const LAYER_CLASS: Record<Layer, string> = {
  far: styles.flakeFar,
  mid: styles.flakeMid,
  near: styles.flakeNear,
};

export function Snowfall() {
  return (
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
            className={`${styles.flake} ${LAYER_CLASS[f.layer]} ${f.shape ? styles.flakeShape : ""}`}
            style={
              {
                width: `${f.shape ? Number(f.size) * 2 : f.size}px`,
                height: `${f.shape ? Number(f.size) * 2 : f.size}px`,
                opacity: f.opacity,
                animationDuration: `${f.swayTime}s`,
                "--sway": `${f.sway}px`,
              } as CSSProperties
            }
          >
            {f.shape ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2M3.3 7l.7 2.7M3.3 7l2.7-.7M20.7 17l-2.7.7M20.7 17l-.7-2.7M3.3 17l2.7.7M3.3 17l.7-2.7M20.7 7l-.7 2.7M20.7 7l-2.7-.7" />
              </svg>
            ) : null}
          </span>
        </span>
      ))}
      <span className={styles.frost} />
    </div>
  );
}

/**
 * Loading screen on first visit, then reveals sections and cards as they
 * scroll into view. Without JavaScript the page shows normally.
 */
export function PageMotion() {
  const [loader, setLoader] = useState<"show" | "hiding" | "gone">("show");

  // Hide the loading screen once the page has loaded (with a short minimum).
  useEffect(() => {
    const started = performance.now();
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_LOADER_MS - (performance.now() - started));
      window.setTimeout(() => {
        setLoader("hiding");
        window.setTimeout(() => setLoader("gone"), 500);
      }, wait);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
    const cap = window.setTimeout(hide, MAX_LOADER_MS);
    return () => {
      window.removeEventListener("load", hide);
      window.clearTimeout(cap);
    };
  }, []);

  // Scroll reveal for every section below the hero.
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section")).slice(1);
    const targets: HTMLElement[] = [];

    const mark = (el: HTMLElement, delay: number) => {
      el.dataset.reveal = "";
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      targets.push(el);
    };

    sections.forEach((section) => {
      // Cards in grids and articles reveal one after another.
      const items = Array.from(
        section.querySelectorAll<HTMLElement>("ul.grid > li, article"),
      ).filter((el) => !el.parentElement?.closest("article"));
      items.forEach((el) => {
        const index = Array.from(el.parentElement?.children ?? []).indexOf(el);
        mark(el, Math.min(index, 6) * 90);
      });

      // Other blocks (headings, text, images) reveal in order.
      const container = section.querySelector<HTMLElement>(":scope > div.mx-auto, :scope > div");
      Array.from(container?.children ?? [])
        .filter((child) => !items.some((item) => child.contains(item)))
        .forEach((child, i) => mark(child as HTMLElement, Math.min(i, 4) * 80));
    });

    main.dataset.motion = "on";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-visible");
          observer.unobserve(el);
          // Once revealed, drop the reveal styles so hover effects respond instantly.
          const delay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
          window.setTimeout(() => {
            delete el.dataset.reveal;
            el.classList.remove("is-visible");
            el.style.removeProperty("--reveal-delay");
          }, delay + 800);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      delete main.dataset.motion;
      targets.forEach((el) => {
        delete el.dataset.reveal;
        el.classList.remove("is-visible");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  if (loader === "gone") return null;
  return <SaleLoader hiding={loader === "hiding"} />;
}
