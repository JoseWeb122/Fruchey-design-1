import { useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/anim";
import Rail from "./components/Rail";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import Plans from "./components/Plans";
import Services from "./components/Services";
import Work from "./components/Work";
import Seasons from "./components/Seasons";
import Why from "./components/Why";
import Testimonials from "./components/Testimonials";
import ServiceArea from "./components/ServiceArea";
import Estimate from "./components/Estimate";
import Footer from "./components/Footer";

export default function App() {
  const [prefill, setPrefill] = useState<string[]>([]);

  // "Inquire about this service" → preselect it in the estimate form
  const handleInquire = (service: string) => {
    setPrefill([service]);
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }, 80);
  };

  // keep ScrollTrigger honest once lazy images have settled
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t1 = window.setTimeout(refresh, 900);
    const t2 = window.setTimeout(refresh, 2500);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <>
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-oat"
      >
        Skip to estimate form
      </a>

      <Rail />
      <Header />

      <div className="lg:pl-[72px]">
        <main>
          <Hero />
          <Trust />
          <Plans />
          <Services onInquire={handleInquire} />
          <Work />
          <Seasons />
          <Why />
          <Testimonials />
          <ServiceArea />
          <Estimate prefill={prefill} />
        </main>
        <Footer />
      </div>
    </>
  );
}
