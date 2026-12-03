"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, UserIcon, ViewIcon } from "@hugeicons/core-free-icons";
import FeatureSections, { type Feature } from "@/components/ui/feature-sections";
import { cn } from "@/lib/utils";

type Group = { label: string; approvers: number; target: number };
type Preset = {
  id: string;
  tab: string;
  title: string;
  body: string;
  basis: string;
  groups: Group[];
  observer?: string;
  fits: string;
};

const PRESETS: Preset[] = [
  {
    id: "amanah",
    tab: "Collective trust",
    title: "Release each stage with 2 of 3 board members",
    body: "For mosque boards (takmir), UPZ and LAZ that already decide on funds together.",
    basis: "The trust (amanah) placed in mosque boards, UPZ and LAZ",
    groups: [{ label: "Chair, treasurer, secretary", approvers: 3, target: 2 }],
    fits: "Mosques, prayer rooms, UPZ",
  },
  {
    id: "dua-tiga",
    tab: "2 collectors, 3 distributors",
    title: "Separate collecting from distributing",
    body: "Two people confirm what comes in; three others approve what goes out.",
    basis: "Talmud, Bava Batra 8b",
    groups: [
      { label: "Collectors", approvers: 2, target: 2 },
      { label: "Distributors", approvers: 3, target: 3 },
    ],
    fits: "Jewish communities, social foundations",
  },
  {
    id: "tanpa-kunci",
    tab: "Clergy without keys",
    title: "Hand the keys to lay stewards",
    body: "Clergy can watch, but approvals are held by the foundation and lay stewards.",
    basis: "Vinaya: monks assisted by lay stewards (kappiya)",
    groups: [{ label: "Foundation and lay stewards", approvers: 3, target: 2 }],
    observer: "Clergy",
    fits: "Buddhist viharas, religious foundations",
  },
  {
    id: "majelis",
    tab: "Council approval",
    title: "Approve each stage through a council",
    body: "A church council, Balinese temple custodians or a Chinese temple board decide by majority vote.",
    basis: "Governance of churches, pura and klenteng",
    groups: [{ label: "Council members", approvers: 5, target: 3 }],
    fits: "Churches, Hindu pura, Chinese klenteng",
  },
];

const TICK_MS = 650;
const HOLD = 4; // ticks the "Released" state stays before the round starts over

/** One round of a preset: approvals light one by one, group after group, then the stage pays out. */
function ApprovalScene({ preset, tick }: { preset: Preset; tick: number }) {
  const need = preset.groups.reduce((n, g) => n + g.target, 0);
  const phase = tick % (need + 1 + HOLD);
  const lit = Math.min(phase, need);
  const paid = phase > need;
  let before = 0;

  return (
    <div
      role="img"
      aria-label={`${preset.tab}: ${preset.groups.map((g) => `${g.target} of ${g.approvers} ${g.label.toLowerCase()}`).join(", then ")}${preset.observer ? `, ${preset.observer.toLowerCase()} as observer` : ""}`}
      className="relative flex aspect-[4/3] flex-col justify-center gap-4 bg-surface pb-3 pt-10 bg-[radial-gradient(color-mix(in_oklab,var(--ink)_12%,transparent)_1px,transparent_1px)] px-5 [background-size:14px_14px]"
    >
      <span className="mono absolute left-4 top-3.5 text-[12px] text-muted-foreground">{preset.tab}</span>
      <AnimatePresence>
        {paid && (
          <motion.span
            initial={{ opacity: 0, y: -4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
            className="absolute right-3 top-3 inline-flex h-6 items-center gap-1 rounded-full bg-primary px-2.5 text-[12px] font-medium text-primary-foreground"
          >
            <HugeiconsIcon icon={Tick02Icon} size={12} strokeWidth={2.5} aria-hidden="true" />
            Released
          </motion.span>
        )}
      </AnimatePresence>

      {preset.groups.map((g, gi) => {
        const start = before;
        before += g.target;
        const done = Math.max(0, Math.min(lit - start, g.target));
        return (
          <div key={g.label} className="flex flex-col items-center gap-2">
            {gi > 0 && <span className="-mt-2 mb-0.5 h-3 w-px bg-[color-mix(in_oklab,var(--ink)_30%,transparent)]" aria-hidden="true" />}
            <div className="flex items-center gap-2">
              {Array.from({ length: g.approvers }, (_, i) => {
                const on = i < done;
                return (
                  <span
                    key={i}
                    className={cn(
                      "grid size-10 place-items-center rounded-full border transition-colors duration-300",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground",
                      g.approvers > 4 && "size-9",
                    )}
                  >
                    <motion.span key={on ? "on" : "off"} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25 }}>
                      <HugeiconsIcon icon={on ? Tick02Icon : UserIcon} size={16} strokeWidth={on ? 2.5 : 1.8} aria-hidden="true" />
                    </motion.span>
                  </span>
                );
              })}
              {preset.observer && (
                <span className="ml-2 grid size-10 place-items-center rounded-full border border-dashed border-[color-mix(in_oklab,var(--ink)_35%,transparent)] text-muted-foreground" title={`${preset.observer}, observer`}>
                  <HugeiconsIcon icon={ViewIcon} size={16} aria-hidden="true" />
                </span>
              )}
            </div>
            <span className="text-[12px] text-muted-foreground">
              {g.label} · <span className="mono text-foreground">{done}/{g.target}</span>
            </span>
          </div>
        );
      })}
      {preset.observer && <span className="text-center text-[12px] text-muted-foreground">{preset.observer} watch, without keys</span>}
    </div>
  );
}

/** Four governance presets as feature cards; each card's scene plays one approval round on a loop while
 *  the section is on screen (a still, finished round under reduced motion). */
export function GovernanceTabs() {
  const ref = React.useRef<HTMLElement>(null);
  const [tick, setTick] = React.useState(0);
  const [inView, setInView] = React.useState(false);
  const [still, setStill] = React.useState(false);

  React.useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!inView || still) return;
    const id = window.setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => window.clearInterval(id);
  }, [inView, still]);

  const features: Feature[] = PRESETS.map((p, i) => {
    const need = p.groups.reduce((n, g) => n + g.target, 0);
    // under reduced motion every card shows its finished round; otherwise the cards start a beat apart
    const t = still ? need + 1 : tick + i * 2;
    return {
      id: p.id,
      title: p.title,
      description: p.body,
      visual: <ApprovalScene preset={p} tick={t} />,
      meta: (
        <dl className="m-0 flex flex-col gap-1 border-t border-border pt-3">
          <div className="flex gap-2">
            <dt className="flex-none">Fits</dt>
            <dd className="m-0 text-foreground">{p.fits}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="flex-none">Basis</dt>
            <dd className="m-0 text-foreground">{p.basis}</dd>
          </div>
        </dl>
      ),
    };
  });

  return (
    <section id="governance" ref={ref} aria-labelledby="governance-h">
      <div className="wrap">
        <FeatureSections
          headingId="governance-h"
          heading="Cross-faith governance presets"
          subheading="Every community already has its own way of deciding on funds. A preset writes it into the Trustless Work escrow: who approves, and how many approvals a stage needs before it is released."
          features={features}
        />
      </div>
    </section>
  );
}
