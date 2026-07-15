import { RobotBackground } from "@/components/sections/RobotBackground";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { VisionSection } from "@/components/sections/VisionSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { FocusSection } from "@/components/sections/FocusSection";
import { StackSection } from "@/components/sections/StackSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <RobotBackground />
      <Navbar />
      <main>
        <Hero />
        <VisionSection />
        <ProductsSection />
        <FocusSection />
        <StackSection />
        <BlogSection />
        <FaqSection />
        <ContactSection />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
