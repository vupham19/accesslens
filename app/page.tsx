import { Hero } from "@/components/marketing/Hero";
import { Features } from "@/components/marketing/Features";
import { DashboardPreview } from "@/components/marketing/DashboardPreview";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Footer } from "@/components/marketing/Footer";
import { Navbar } from "@/components/marketing/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
      <HowItWorks />
      <Footer />
    </>
  );
}