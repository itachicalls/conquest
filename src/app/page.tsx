import { LivingBackground } from "@/components/LivingBackground";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { Services } from "@/components/Services";
import { FullScope } from "@/components/FullScope";
import { WhyConquest } from "@/components/WhyConquest";
import { About } from "@/components/About";
import { WorkGallery } from "@/components/WorkGallery";
import { CompareSection } from "@/components/CompareSection";
import { Industries } from "@/components/Industries";
import { Testimonials } from "@/components/Testimonials";
import { SummitBanner } from "@/components/SummitBanner";
import { Process } from "@/components/Process";
import { MidCTA } from "@/components/MidCTA";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";

export default function Home() {
  return (
    <>
      <LivingBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <ServiceMarquee />
          <Services />
          <FullScope />
          <WhyConquest />
          <About />
          <WorkGallery />
          <CompareSection />
          <Industries />
          <Testimonials />
          <SummitBanner />
          <Process />
          <MidCTA />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <MobileCTA />
      </div>
    </>
  );
}
