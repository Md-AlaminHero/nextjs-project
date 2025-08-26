import Image from "next/image";
import Banner from "./Components/Banner";
import ProductsPage from "./products/page";
import AboutSection from "./about/page";

export default function Home() {
  return (
    <section className="bg-white">
      <Banner></Banner>
      <ProductsPage></ProductsPage>
      <AboutSection></AboutSection>
    </section>
  );
}