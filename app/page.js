import "./page.css";
import Header from "./components/Header"
import Hero from "./components/Hero"
import ResearchSupport from "./components/ResearchSupport";
import ServiceSection from "./components/ServiceSection";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <main>
      <Header></Header>
      <Hero></Hero>
      <ResearchSupport></ResearchSupport>
      <ServiceSection></ServiceSection>
      <Testimonials></Testimonials>
    </main>
  );
}

