import About from "./componnts/About";
import Benefits from "./componnts/Benefits";
import CTA from "./componnts/CTA";
import Footer from "./componnts/Footer";
import Hero from "./componnts/Hero";
import Navbar from "./componnts/Navvar";
import Process from "./componnts/Process";
import Services from "./componnts/Services ";
import Skills from "./componnts/Skills";
import Works from "./componnts/Works";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Navbar />
      <Hero />
      <Services />
      <Skills />
      {/* <Benefits />
      <Process /> */}
      <Works />
      <About />
      <CTA />
      <Footer />
    </div>
  );
}
