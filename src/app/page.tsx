// import Hero from "@/components/hero"
// import AboutSection from "@/components/about-section"
// import WhatsAppButton from "@/components/whatsapp-button"
import Hero from "./components/hero";
import AboutSection from "./components/about-section";
import WhatsAppButton from "./components/whatsapp-button";
// import StatsCounter from "./components/start-counter";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <AboutSection />
      {/* <StatsCounter /> */}
      <WhatsAppButton />
    </div>
  )
}