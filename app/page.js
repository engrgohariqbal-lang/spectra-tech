import { HeroCarousel } from "@/components/homeComponents/hero-carousel";
import { AboutUsSection } from "@/components/aboutComponents/about-us-section";
import { StatsStrip } from "@/components/aboutComponents/stats-strip";
import { ExploreProducts } from "@/components/homeComponents/explore-products";
import { OurSolutions } from "@/components/homeComponents/our-solutions";
import { HomeContact } from "@/components/homeComponents/home-contact";
import { JsonLd } from "@/components/layoutComponents/json-ld";
import { faqData } from "@/lib/structured-data";
import SpectraFAQs from "../components/homeComponents/spectraFAQs";

export default function Home() {
  return (
    <>
      <JsonLd data={faqData} />
      <HeroCarousel />
      <AboutUsSection />
      <StatsStrip />
      <ExploreProducts />
      <OurSolutions />
      <SpectraFAQs />
      <HomeContact />
    </>
  );
}
