import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Story from "@/components/Story";
import Services from "@/components/Services";
import Stays from "@/components/Stays";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import Instagram from "@/components/Instagram";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Welcome />
      <Story />
      <Services />
      <Stays />
      <Amenities />
      <Location />
      <Instagram />
      <CTA />
      <Footer />
    </main>
  );
}