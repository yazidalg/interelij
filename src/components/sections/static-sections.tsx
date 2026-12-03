import { Button } from "@/components/ui/button";
import { MAIN_ACTION } from "@/lib/program";
import { FlowGlobe } from "./flow-globe";

export function Alur() {
  return (
    <section id="alur" aria-labelledby="alur-h">
      <div className="wrap">
        <FlowGlobe />
      </div>
    </section>
  );
}

const FAQ = [
  {
    q: "Apakah donasi ini memakai kripto?",
    a: "Di sisi pengirim, ya: donatur di luar negeri mengirim USDC. Di Indonesia semua pembayaran tetap rupiah lewat mitra berizin, karena rupiah satu-satunya alat pembayaran yang sah.",
  },
  { q: "Apakah nama donatur terlihat?", a: "Tidak. Dashboard hanya menampilkan kode kuitansi, dan kode itu juga dipakai untuk mengecek donasi." },
  { q: "Bagaimana kalau pengurus tidak sepakat?", a: "Dana tetap di escrow. Sebuah tahap tidak cair sebelum target persetujuannya tercapai." },
  { q: "Bisakah dipakai untuk zakat?", a: "Belum. Zakat disalurkan lewat BAZNAS atau LAZ resmi, jadi perlu kemitraan dengan lembaga tersebut lebih dulu." },
  { q: "Apakah sudah bisa dipakai dengan uang sungguhan?", a: "Belum. intereliJ masih berjalan di Stellar testnet sebagai prototipe hackathon." },
];

export function Faq() {
  return (
    <section id="faq" className="ground-surface" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="head">
          <h2 id="faq-h">Pertanyaan tentang intereliJ</h2>
        </div>
        <dl className="faq">
          {FAQ.map((f) => (
            <div key={f.q} className="faq__item">
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const COLUMNS = [
  {
    head: "Produk",
    links: [
      { href: "#program", label: "Dashboard program" },
      { href: "#alur", label: "Alur dana" },
      { href: "#tata-kelola", label: "Preset tata kelola" },
    ],
  },
  {
    head: "Teknologi",
    links: [
      { href: "https://developers.stellar.org", label: "Stellar" },
      { href: "https://docs.trustlesswork.com", label: "Trustless Work" },
      { href: "https://developer.gaian.network/v2/introduction", label: "Gaian" },
    ],
  },
  {
    head: "Bantuan",
    links: [
      { href: "#faq", label: "Pertanyaan" },
      { href: MAIN_ACTION.href, label: "Email tim intereliJ" },
    ],
  },
];

export function FooterClosing() {
  return (
    <footer className="closing" id="kontak" aria-labelledby="close-h">
      <div className="wrap">
        <div className="close">
          <div className="close__head">
            <div>
              <h2 id="close-h">Program pertama untuk rumah ibadahmu</h2>
              <p className="mt-4 text-[18px]">Pilih preset, bagi dana ke tahap pekerjaan, lalu bagikan dashboard ke jamaah.</p>
            </div>
            <Button asChild>
              <a href={MAIN_ACTION.href}>{MAIN_ACTION.label}</a>
            </Button>
          </div>
          <p className="close__name" aria-hidden="true">
            intereliJ
          </p>
        </div>
        <div className="footer__dir">
          <div className="footer__cols">
            {COLUMNS.map((c) => (
              <div key={c.head}>
                <h3 className="text-[14px] font-medium">{c.head}</h3>
                <ul className="mt-3 flex flex-col">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="u-link inline-flex min-h-11 items-center text-[15px] text-muted-foreground">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="footer__legal">intereliJ © 2026 · Prototipe untuk Build Your Bridge Hackathon di Stellar testnet</p>
        </div>
      </div>
    </footer>
  );
}
