import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import Benefits from "@/components/site/Benefits";
import SavingsCalculator from "@/components/site/SavingsCalculator";
import Merchant from "@/components/site/Merchant";
import HowItWorks from "@/components/site/HowItWorks";
import Faq from "@/components/site/Faq";
import JoinCta from "@/components/site/JoinCta";
import SiteFooter from "@/components/site/SiteFooter";
import ScrollToTopOnLoad from "@/components/site/ScrollToTopOnLoad";
import ScrollReveal from "@/components/site/ScrollReveal";

/** Trang chủ = ghép các section theo thứ tự. Thêm/bớt/đổi chỗ section tại đây. */
export default function Home() {
  return (
    <main>
      <ScrollToTopOnLoad />
      <ScrollReveal />
      <SiteHeader active="/" />
      <Hero />
      <Benefits />
      <SavingsCalculator />
      <Merchant />
      <HowItWorks />
      <Faq />
      <JoinCta />
      <SiteFooter />
    </main>
  );
}
