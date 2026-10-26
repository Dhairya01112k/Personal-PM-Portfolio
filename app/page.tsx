import { Chatbot } from "@/components/chatbot";
import { Footer, Navbar, TopBanner } from "@/components/chrome";
import { Hero, Marquee } from "@/components/hero";
import {
  About,
  Beyond,
  Contact,
  Education,
  Experience,
  Work,
} from "@/components/sections";

export default function Page() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <TopBanner />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Education />
      <Experience />
      <Beyond />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
