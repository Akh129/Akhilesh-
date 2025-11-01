import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ToolsSection from "@/components/ToolsSection";
import Features from "@/components/Features";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <ToolsSection />
      <Features />
      <Contact />
      <Footer />
    </main>
  );
}
