import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "intereliJ: escrow donasi diaspora untuk rumah ibadah di Indonesia",
  description:
    "Donasi dari luar negeri ditahan per tahap pekerjaan, cair setelah 2 dari 3 pengurus setuju, lalu dibayar dalam rupiah ke toko atau kontraktor.",
  openGraph: {
    title: "intereliJ: donasi diaspora untuk rumah ibadah",
    description: "Escrow per tahap di Stellar, persetujuan 2 dari 3 pengurus, pembayaran rupiah lewat Gaian.",
    type: "website",
    images: ["share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "favicon.svg" },
  other: { "page-type": "software", "site-kind": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f9f8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // the inline script below adds m-enter before React hydrates, on purpose
    <html lang="id" data-type="software" data-radius="soft" data-buttons="tonal" suppressHydrationWarning>
      <head>
        {/* the hero's words wait for the entrance instead of flashing (motion.md); 700 ms at most */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700)",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
