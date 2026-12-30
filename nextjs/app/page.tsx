import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import ProductCarousel from "@/components/ProductCarousel";
import Wholesaler from "@/components/Wholesaler";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ProductCarousel />
      <Highlights />
      <Wholesaler />
      <Certifications />
    </>
  );
}
