import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HorizontalWork from "@/components/HorizontalWork";
import BrandsMarquee from "@/components/BrandsMarquee";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <BrandsMarquee />
      <HorizontalWork />
      <About />
      <Footer />
    </main>
  );
}
