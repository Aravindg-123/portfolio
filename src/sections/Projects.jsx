import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

const fadeUp = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="bg-main border-t border-white/[0.05] py-28 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">

        <motion.p className="sec-label" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          02 · Projects
        </motion.p>

        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4 mb-14"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          <h2
            className="text-3xl md:text-[2.5rem] font-bold leading-tight tracking-tight text-white max-w-xs"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Selected Work
          </h2>
          <p className="text-[12.5px] text-white/25 max-w-[200px] leading-relaxed">
            Click any card to explore project details.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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
