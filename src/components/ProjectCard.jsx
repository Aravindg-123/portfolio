import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectCard({ project, index, onClick }) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onMouseMove={onMouseMove}
      onClick={() => onClick(project)}
      className="card card-hover group relative cursor-pointer overflow-hidden p-9 hover:bg-white/[0.05]"
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(248,113,113,0.12), transparent 65%)",
        }}
      />
      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-col">
        <div className="mb-8 flex items-start justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 text-[22px] ring-1 ring-white/10">
            {project.emoji}
          </span>
          <span className="font-mono text-[11px] text-white/25">{project.year}</span>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-red-300/70">
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-[1.18rem] font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-red-200">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-[13px] font-light leading-relaxed text-white/40">{project.shortDesc}</p>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10.5px] font-medium text-white/50"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-1 py-1 text-[10.5px] text-white/25">+{project.tags.length - 3}</span>
          )}
        </div>

        <div className="mt-7 flex items-center gap-1.5 border-t border-white/8 pt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 group-hover:text-red-200">
          View case study
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </motion.div>
  );
}
