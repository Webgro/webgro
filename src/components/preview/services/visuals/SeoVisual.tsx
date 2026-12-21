"use client";

import { useRef } from "react";
import { BrushBand } from "../BrushBand";
import { useSceneOnly } from "./useSceneOnly";

/** Clicks from Google search for funcases.com, all countries, from Search Console. Every bar is drawn to scale. */
const MONTHS = [
  { month: "September", before: 11341, after: 26411 },
  { month: "October", before: 14147, after: 25500 },
  { month: "November", before: 20811, after: 28627 },
];
const MAX = Math.max(...MONTHS.map((m) => m.after));
const show = (n: number) => n.toLocaleString("en-GB");

/**
 * Three pairs of bars, last year in grey and this year in blue. The grey year
 * stands first, then the blue bars rise past it.
 */
export function SeoVisual({ still = false }: { still?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useSceneOnly(root, ({ timeline }) => {
    const el = root.current!;
    const q = (s: string) => el.querySelectorAll(s);
    const tl = timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top 88%", end: "top 24%", scrub: 0.5 },
    });
    tl.fromTo(q(".pv-svc-clicks-base"), { clipPath: "inset(-50% 100% -50% 0%)" }, { clipPath: "inset(-50% 0% -50% 0%)", duration: 0.5 }, 0)
      .fromTo(q(".is-before i"), { scaleY: 0 }, { scaleY: 1, duration: 0.45, stagger: 0.12, ease: "power2.out" }, 0.15)
      .fromTo(q(".is-before em"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, stagger: 0.12 }, 0.45)
      .fromTo(q(".is-after i"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.18, ease: "power2.out" }, 0.8)
      .fromTo(q(".is-after em"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, stagger: 0.18 }, 1.25)
      .fromTo(q(".pv-svc-clicks-rise"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 1.5);
  }, still);

  return (
    <div className="pv-svc-clicks" ref={root}>
      <div className="pv-svc-clicks-head">
        <div>
          <p className="pv-svc-clicks-title">Fun Cases, clicks from Google</p>
          <p className="pv-svc-clicks-key"><span>2025</span><span className="is-after-key">2026</span></p>
        </div>
        <strong className="pv-svc-clicks-rise">+74%</strong>
      </div>
      <div className="pv-svc-clicks-plot">
        {MONTHS.map((m) => (
          <div className="pv-svc-clicks-pair" key={m.month}>
            <span className="pv-svc-clicks-bar is-before" style={{ ["--h" as string]: m.before / MAX }}><em>{show(m.before)}</em><i /></span>
            <span className="pv-svc-clicks-bar is-after" style={{ ["--h" as string]: m.after / MAX }}><em>{show(m.after)}</em><i /></span>
          </div>
        ))}
      </div>
      <BrushBand className="pv-svc-clicks-base" seed={6} />
      <div className="pv-svc-clicks-months" aria-hidden="true">{MONTHS.map((m) => <span key={m.month}>{m.month}</span>)}</div>
    </div>
  );
}
