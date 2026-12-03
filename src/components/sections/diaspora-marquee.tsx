"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CITIES = ["Taipei", "Hong Kong", "Kuala Lumpur", "Singapura", "Riyadh", "Seoul", "Tokyo", "Dubai", "Osaka", "Kaohsiung"];

const FACTS = [
  {
    title: "Masuk dengan passkey",
    body: "Sidik jari atau Face ID di ponsel, tanpa seed phrase yang harus dicatat.",
    ui: (
      <>
        <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
            <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
          </svg>
        </span>
        <span className="flex flex-col">
          <span className="text-[14px] font-medium">Masuk ke intereliJ</span>
          <span className="text-[13px] text-muted-foreground">Gunakan passkey di perangkat ini</span>
        </span>
      </>
    ),
  },
  {
    title: "Menyimpan kode kuitansi",
    body: "Nama donatur tidak pernah tampil. Kode itu dipakai untuk mengecek donasi.",
    ui: (
      <span className="flex w-full items-center justify-between gap-3">
        <span className="flex flex-col">
          <span className="text-[13px] text-muted-foreground">Kode kuitansi</span>
          <span className="mono text-[18px]">IJ-7K3F</span>
        </span>
        <span className="mono text-[14px]">Rp1.250.000</span>
      </span>
    ),
  },
  {
    title: "Menanggung biaya jaringan",
    body: "Biaya transaksi Stellar ditanggung aplikasi, jadi donatur tidak perlu punya XLM.",
    ui: (
      <span className="flex w-full items-center justify-between gap-3">
        <span className="flex flex-col">
          <span className="text-[13px] text-muted-foreground">Biaya jaringan</span>
          <span className="mono text-[18px]">0 XLM</span>
        </span>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[13px]">Ditanggung aplikasi</span>
      </span>
    ),
  },
];

/** Dealt moment: marquee-row. One row of real words (the cities where donors work) moves slowly
 *  sideways in a loop; scrolling the section speeds it up (GSAP ScrollTrigger scoped to this section,
 *  no pin). It pauses under the pointer and has a pause button; reduced motion shows a wrapped row. */
export function DiasporaMarquee() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);
  const [still, setStill] = React.useState(false);
  const tweenRef = React.useRef<gsap.core.Tween | null>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tween = gsap.to(track, { xPercent: -50, ease: "none", duration: 48, repeat: -1 });
      tweenRef.current = tween;
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (tween.paused()) return;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 5);
          gsap.to(tween, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1.2 }) });
        },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    const t = tweenRef.current;
    if (!t) return;
    if (paused) t.pause();
    else t.resume();
  }, [paused]);

  const hold = (on: boolean) => {
    const t = tweenRef.current;
    if (!t || paused) return;
    gsap.to(t, { timeScale: on ? 0 : 1, duration: 0.4, overwrite: true });
  };

  return (
    <section ref={sectionRef} id="diaspora" data-moment="marquee-row" aria-labelledby="diaspora-h">
      <div className="wrap">
        <div className="head">
          <h2 id="diaspora-h">
            Donasi dari kota tempat kamu bekerja. <span className="muted">Rupiahnya sampai ke kampung.</span>
          </h2>
        </div>
        <div className="marquee-box" data-edge-free>
        <p className="sr-only">Donatur bisa mengirim dari {CITIES.join(", ")} dan kota lain.</p>
        <div className="marquee" aria-hidden="true" data-still={still || undefined} onPointerEnter={() => hold(true)} onPointerLeave={() => hold(false)}>
          <div ref={trackRef} className="marquee__track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee__row" data-copy={copy}>
                {CITIES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
          {!still && (
            <button type="button" className="pause-disc" data-pause aria-label={paused ? "Putar baris kota" : "Jeda baris kota"} onClick={() => setPaused((p) => !p)}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
              </svg>
            </button>
          )}
        </div>
        <ul className="facts">
          {FACTS.map((f) => (
            <li key={f.title} className="facts__item">
              <div className="fact-ui" data-ui>
                {f.ui}
              </div>
              <h3>{f.title}</h3>
              <p className="mt-2">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
