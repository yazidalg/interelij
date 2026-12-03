import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { ProgramDashboard } from "@/components/sections/program-dashboard";
import { GovernanceTabs } from "@/components/sections/governance-tabs";
import { DiasporaMarquee } from "@/components/sections/diaspora-marquee";
import { PrivacyZK } from "@/components/sections/privacy-zk";
import { Alur, Faq, FooterClosing } from "@/components/sections/static-sections";

export default function Page() {
  return (
    <>
      {/* deal: kind software (fintech) · hero collage · palette teal-on-paper · type urbanist · radius soft ·
          nav-centre · footer-columns · close-word · rhythm surface-pairs · buttons tonal · mark ring ·
          moments marquee-row (#diaspora) · effect: cobe globe in #alur */}
      <SiteHeader />
      <main id="top">
        <Hero />
        <ProgramDashboard />
        <Alur />
        <GovernanceTabs />
        <DiasporaMarquee />
        <Faq />
        <PrivacyZK />
      </main>
      <FooterClosing />
    </>
  );
}
