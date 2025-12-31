import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Services } from "@/components/home/Services";
import { Portfolio } from "@/components/home/Portfolio";
import { CTA } from "@/components/home/CTA";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <ContactForm />
      <CTA />
      <Footer />
    </main>
  );
}
