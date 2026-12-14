// The logo philosophy (brand foundation 01): ten prayer beads in a ring, the three ideas behind them,
// and the three ways the beads light up. Static, no motion.

// clockwise from the top bead, on the logo's 260 x 271 grid
const BEADS: [number, number][] = [
  [130, 31.9], [190.6, 51.6], [228.1, 103.2], [228.1, 166.9], [190.6, 218.5],
  [130, 238.2], [69.4, 218.5], [31.9, 166.9], [31.9, 103.2], [69.4, 51.6],
];

function Beads({ lit = () => true, className }: { lit?: (i: number) => boolean; className?: string }) {
  return (
    <svg className={className} viewBox="-5.5 -0.5 271 271" aria-hidden="true">
      {BEADS.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={31.9} fill={lit(i) ? "var(--ink)" : "var(--brand-sage)"} />
      ))}
    </svg>
  );
}

const POINTS = [
  {
    n: "01 / The idea",
    title: "Unity in religious diversity",
    body: "We believe in Bhinneka Tunggal Ika, unity in diversity, above all in faith. intereliJ is one way of giving that works for any house of worship.",
  },
  {
    n: "02 / The symbol",
    title: "Prayer beads",
    body: "Many religions share one practice: counting prayers on a string of beads, from the tasbih to the rosary and the japa mala. Ten of them form the ring.",
  },
  {
    n: "03 / Colour and type",
    title: "Clean, clear, comfortable",
    body: "Transactions must be clean, the guide must be clear, and people must feel comfortable. Deep teal and sage green: life, renewal and spiritual growth in many traditions.",
  },
];

const STATES = [
  { name: "Faith", note: "Every bead, lit", lit: () => true },
  { name: "Unity", note: "Many faiths, one ring", lit: (i: number) => i % 2 === 0 },
  { name: "Connectivity", note: "Abroad, linked home", lit: (i: number) => i >= 1 && i <= 6 },
];

export function LogoPhilosophy() {
  return (
    <section id="beads" aria-labelledby="beads-h">
      <div className="wrap">
        <div className="beads">
          <figure className="beads__card">
            <span className="label">The brand signature</span>
            <div className="beads__sign">
              <Beads className="beads__mark" />
              <p className="beads__word">intereliJ</p>
            </div>
            <figcaption className="beads__line">Giving with proof, building with trust.</figcaption>
          </figure>

          <div className="beads__text">
            <div className="head">
              <span className="label muted">Logo philosophy</span>
              <h2 id="beads-h">Ten prayer beads, one ring</h2>
            </div>
            <ol className="beads__points">
              {POINTS.map((p) => (
                <li key={p.n}>
                  <span className="label muted">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.body}</p>
                </li>
              ))}
            </ol>
            <ul className="beads__states" aria-label="The three ways the beads light up">
              {STATES.map((s) => (
                <li key={s.name}>
                  <Beads lit={s.lit} className="beads__state" />
                  <span>
                    <b>{s.name}</b>
                    <span className="muted">{s.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
