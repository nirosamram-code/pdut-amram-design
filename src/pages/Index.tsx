import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { PriceList } from "@/components/PriceList";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { Preloader } from "@/components/Preloader";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setIsLoading(false)} />
      <div
        dir="rtl"
        className="min-h-screen bg-background transition-opacity duration-500"
        style={{ opacity: isLoading ? 0 : 1 }}
      >
        <Header />
        <main>
          <Hero />
          <About />
          <PriceList />
          <Testimonials />
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </>
  );
};

export default Index;
