import { Nav } from "./components/Nav";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { WorkSection } from "./components/WorkSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationSection } from "./components/EducationSection";
import { PublicationsSection } from "./components/PublicationsSection";
import { ContactSection } from "./components/ContactSection";
import { FilmGrain, FilmReelDivider } from "./components/FilmGrain";

export default function App() {
  return (
    <div style={{ position: "relative", background: "#0c0908", minHeight: "100vh", overflowX: "hidden" }}>
      <FilmGrain />
      <Nav />
      <HeroSection />
      <FilmReelDivider />
      <AboutSection />
      <FilmReelDivider />
      <WorkSection />
      <FilmReelDivider />
      <SkillsSection />
      <FilmReelDivider />
      <EducationSection />
      <FilmReelDivider />
      <PublicationsSection />
      <FilmReelDivider />
      <ContactSection />
    </div>
  );
}
