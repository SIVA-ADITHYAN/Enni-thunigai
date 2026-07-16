import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import MarqueeBand from "../components/MarqueeBand";
import About from "../components/About";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import WhyUs from "../components/WhyUs";
import Schedule from "../components/Schedule";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash]);

  return (
    <>
      <Hero />
      <MarqueeBand />
      <About />
      <Benefits />
      <MarqueeBand />
      <Services />
      <WhyUs />
      <Schedule />
      <Pricing />
      <Testimonials />
      <CTA />
    </>
  );
}
