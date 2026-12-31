import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsMatrix } from "./components/SkillsMatrix";
import { CredentialsBand } from "./components/CredentialsBand";
import { ContactFooter } from "./components/ContactFooter";

export function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-canvas"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsMatrix />
        <CredentialsBand />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
