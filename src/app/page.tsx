import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Process from "@/components/home/Process";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProducts />
      <Process />
      <ContactCTA />
    </>
  );
}
