import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import Subjects from "@/components/Subjects";
import Teachers from "@/components/Teachers";
import Results from "@/components/Results";
import Pricing from "@/components/Pricing";
import LMS from "@/components/LMS";
import TrialLesson from "@/components/TrialLesson";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowWeWork />
        <Subjects />
        <Teachers />
        <Results />
        <Pricing />
        <LMS />
        <TrialLesson />
      </main>
      <Footer />
    </>
  );
}
