import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { WhatsIncluded } from "@/components/WhatsIncluded";
import { MembersArea } from "@/components/MembersArea";
import { Bonus } from "@/components/Bonus";
import { Benefits } from "@/components/Benefits";
import { ForWhom } from "@/components/ForWhom";
import { Testimonials } from "@/components/Testimonials";
import { Guarantee } from "@/components/Guarantee";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <WhatsIncluded />
      <MembersArea />
      <Bonus />
      <Benefits />
      <ForWhom />
      <Testimonials />
      <Guarantee />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
