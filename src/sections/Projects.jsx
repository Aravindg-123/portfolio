import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { projects } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import AllProjectsModal from "../components/AllProjectsModal";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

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

        <div className="mb-10 flex justify-center">
          <button
            onClick={() => setShowAll(true)}
            className="group inline-flex h-12 items-center gap-2.5 rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 px-4 text-red-300 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:from-red-500/30 hover:to-rose-500/30 hover:text-white hover:ring-red-500/40 hover:shadow-[0_8px_24px_rgba(239,68,68,0.3)]"
            title="View all projects"
          >
            <FolderOpen size={20} className="transition-transform duration-300 group-hover:scale-110" />
            <span className="text-[13px] font-semibold tracking-wide">All Projects</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        {showAll && <AllProjectsModal onClose={() => setShowAll(false)} />}
      </AnimatePresence>
    </section>
  );
}
