import StatusBar from "@/components/StatusBar";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import FloatingCTA from "@/components/FloatingCTA";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Portfolio from "@/sections/Portfolio";
import ClientPitch from "@/sections/ClientPitch";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <StatusBar />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <ClientPitch />
        <Contact />
      </main>

      <Footer />
      <FloatingCTA />
    </>
  );
}
