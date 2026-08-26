import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";

export default function AllProjectsModal({ onClose }) {
  const [active, setActive] = useState(projects[0]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed inset-0 z-50 flex flex-col overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex h-full w-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 md:px-12 lg:px-24">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                All Projects
              </h2>
              <p className="mt-2 text-[14px] text-white/40">{projects.length} projects across AI, full-stack, vision & IoT</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/50 transition-all duration-200 hover:border-white/30 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Content: side-by-side layout */}
          <div className="flex min-h-0 flex-1 gap-6 px-6 pb-8 md:px-12 lg:px-24">
            {/* Left: Project List */}
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-2">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActive(project)}
                  className={`group flex cursor-pointer items-center gap-5 rounded-2xl border p-5 transition-all duration-300 ${
                    active?.id === project.id
                      ? "border-red-500/40 bg-red-500/10"
                      : "border-white/8 bg-white/[0.03] hover:border-red-500/30 hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 text-[22px] ring-1 ring-white/10">
                    {project.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className={`truncate font-display text-[1.05rem] font-semibold transition-colors duration-300 ${active?.id === project.id ? "text-red-200" : "text-white group-hover:text-red-200"}`}>
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] text-white/25">{project.year}</span>
                    </div>
                    <p className="mt-1 truncate text-[12.5px] text-white/35">{project.shortDesc}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-white/45">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-1 text-[10px] text-white/20">+{project.tags.length - 3}</span>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="shrink-0 text-white/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-300" />
                </motion.div>
              ))}
            </div>

            {/* Right: Detail Panel */}
            <div className="hidden min-h-0 w-[420px] shrink-0 overflow-y-auto lg:block">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="sticky top-0 rounded-3xl border border-white/10 bg-[#0c0e18] p-7"
                  >
                    <DetailContent project={active} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function DetailContent({ project }) {
  if (!project) return null;
  return (
    <div>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/25 to-rose-500/25 text-[26px] ring-1 ring-white/10">
            {project.emoji}
          </span>
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-white">{project.title}</h3>
            <div className="mt-1 flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 font-semibold uppercase tracking-widest text-red-200">
                {project.category}
              </span>
              <span className="font-mono text-white/30">{project.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="my-5 h-px bg-gradient-to-r from-red-500/40 via-white/10 to-transparent" />

      <p className="text-[13.5px] font-medium leading-relaxed text-white/65">{project.shortDesc}</p>
      <p className="mt-4 text-[13px] font-light leading-[1.9] text-white/45">{project.detail}</p>

      <p className="sec-label mb-3 mt-7">Tech Stack</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11.5px] font-medium text-white/60 transition-colors duration-200 hover:border-red-500/40 hover:text-white"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
