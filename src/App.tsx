import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeBand from "./components/MarqueeBand";
import About from "./components/About";
import Benefits from "./components/Benefits";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Schedule from "./components/Schedule";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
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
      <Footer />
    </div>
  );
}

export default App;
