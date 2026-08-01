import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.065, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onClick={() => onClick(project)}
      className="group relative bg-card border border-white/[0.07] p-8 cursor-pointer overflow-hidden"
    >
      {/* White fill sweep on hover */}
      <motion.div
        className="absolute inset-0 bg-white"
        style={{ scaleY: 0, originY: "100%", transformOrigin: "bottom" }}
        whileHover={{ scaleY: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Hover border highlight */}
      <div className="absolute inset-0 border border-transparent group-hover:border-white/80 transition-colors duration-300 pointer-events-none" />

      <div className="relative z-10">
        {/* Meta row */}
        <div className="flex items-start justify-between mb-7">
          <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-white/30 group-hover:text-black/40 transition-colors duration-300">
            {project.category}
          </span>
          <span className="text-[10px] font-mono text-white/20 group-hover:text-black/30 transition-colors duration-300">
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[1.1rem] font-bold mb-4 leading-snug text-white group-hover:text-black transition-colors duration-300"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {project.title}
        </h3>

        {/* Desc */}
        <p className="text-[13px] text-white/42 group-hover:text-black/55 transition-colors duration-300 leading-relaxed mb-7 line-clamp-2">
          {project.shortDesc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-[3px] text-[10px] font-medium border border-white/[0.11] group-hover:border-black/20 text-white/45 group-hover:text-black/55 tracking-wide transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-[3px] text-[10px] text-white/20 group-hover:text-black/30 transition-colors duration-300">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-1.5 pt-4 border-t border-white/[0.06] group-hover:border-black/10 transition-colors duration-300">
          <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-white/28 group-hover:text-black/45 transition-colors duration-300">
            View Details
          </span>
          <ArrowUpRight
            size={12}
            className="text-white/28 group-hover:text-black/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </motion.div>
  );
}
