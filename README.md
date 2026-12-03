# intereliJ: landing page

Landing page intereliJ untuk Build Your Bridge Hackathon. Dibangun dengan Next.js (static export), Tailwind v4, shadcn/ui, Motion, GSAP, NumberFlow, cobe dan Hugeicons.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

Node 20 atau lebih baru.

## Struktur

| Bagian | File | Library |
|---|---|---|
| Header dan menu ponsel | `src/components/sections/site-header.tsx` | Motion |
| Hero (collage) dan kartu persetujuan yang berulang | `src/components/sections/hero.tsx` | Motion, NumberFlow |
| Dashboard program (tab tahap yang berputar sendiri) | `src/components/sections/program-dashboard.tsx` | `ui/bento-card`, Motion, NumberFlow |
| Alur dana: globe dan feed kejadian | `src/components/sections/flow-globe.tsx` | `ui/cobe-globe-cdn` (cobe), Motion, NumberFlow |
| Preset tata kelola (kartu beranimasi) | `src/components/sections/governance-tabs.tsx` | `ui/feature-sections`, Motion |
| Baris kota diaspora | `src/components/sections/diaspora-marquee.tsx` | GSAP ScrollTrigger |
| Keberatan donatur (ZK) | `src/components/sections/privacy-zk.tsx` | Motion, NumberFlow |
| FAQ dan footer | `src/components/sections/static-sections.tsx` | shadcn Button |
| Data program | `src/lib/program.ts` | |
| Token desain | `src/app/globals.css` | Tailwind v4 |

Komponen UI ada di `src/components/ui`: button dan badge (shadcn, ditulis manual karena registry shadcn tidak bisa dijangkau dari lingkungan build), serta bento-card, cobe-globe-cdn dan feature-sections (diadaptasi dari 21st.dev). `components.json` sudah disiapkan untuk `npx shadcn add` berikutnya.

## Catatan

- Tombol utama "Daftarkan rumah ibadah" masih memakai `mailto:daftar@interelij.example` sebagai pengganti. Ganti di `src/lib/program.ts` begitu ada alamat atau formulir sungguhan.
- `next.config.ts` memakai `assetPrefix: "./"` hanya saat build, supaya hasil `out/` bisa dibuka dari sub-folder. Di `npm run dev` prefix itu dimatikan karena membuat halaman tidak ter-hydrate.
- Label kota di globe memakai CSS Anchor Positioning (Chrome dan Edge terbaru); di browser lain globe tetap tampil tanpa label.
- Semua angka di jendela produk (program, tahap, kode kuitansi) adalah data tampilan, bukan data nyata.
- Desain mengikuti Taste Skill 2.5 (deal: palet teal-on-paper, tipe Urbanist + DM Mono, hero collage). Rencana lengkapnya di `PLAN.md`, pengecualian checker di `.taste-skill/waivers.json`.
