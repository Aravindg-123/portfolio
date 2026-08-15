import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="relative px-6 py-32 md:px-12 md:py-40 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Projects"
          title={
            <>
              Things I&apos;ve <span className="text-gradient">built & shipped</span>
            </>
          }
          description="A selection of work across AI, full-stack, computer vision and IoT — click any card for the full story."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
