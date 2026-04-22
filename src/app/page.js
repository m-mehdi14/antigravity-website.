import ScrollObserver from "@/components/ScrollObserver";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Timeline from "@/components/sections/Timeline";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        
        <ScrollObserver>
          <Features />
          <Stats />
          <Timeline />
          <Testimonials />
          <Pricing />
          <CTABanner />
        </ScrollObserver>
      </main>
      <Footer />
    </>
  );
}
