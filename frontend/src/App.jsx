import { useEffect, useState } from "react";
import SmoothScroll from "./components/motion/SmoothScroll";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import VelocityBand from "./components/sections/VelocityBand";
import SelectedWork from "./components/sections/SelectedWork";
import Capabilities from "./components/sections/Capabilities";
import Footer from "./components/layout/Footer";
import CaseStudyModal from "./components/sections/CaseStudyModal";
import ContactDrawer from "./components/sections/ContactDrawer";
import { portfolioService } from "./services/portfolioService";
import { fallbackProjects } from "./data/fallbackProjects";

export default function App() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    let active = true;
    portfolioService.fetchProjects().then((data) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setProjects(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
        <Navbar onOpenContact={() => setContactOpen(true)} />

        <main>
          <Hero onOpenContact={() => setContactOpen(true)} />
          <VelocityBand />
          <SelectedWork
            projects={projects}
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <Capabilities />
        </main>

        <Footer onOpenContact={() => setContactOpen(true)} />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ContactDrawer
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </SmoothScroll>
  );
}