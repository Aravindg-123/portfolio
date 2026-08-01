import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {/* ── Backdrop ── */}
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-50"
        style={{ backgroundColor: "rgba(0,0,0,0.80)", backdropFilter: "blur(8px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={onClose}
      />

      {/* ── Dialog box ── */}
      <motion.div
        key="dialog"
        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-6 md:p-12"
      >
        <motion.div
          className="pointer-events-auto w-full max-w-[560px] flex flex-col"
          style={{
            backgroundColor: "#141414",
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.04)",
            maxHeight: "82vh",
            overflow: "hidden",
          }}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 310, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Title bar ── */}
          <div
            className="flex items-center justify-between px-7 py-5"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.09)" }}
          >
            <div className="flex items-center gap-3">
              {/* Traffic-light dots */}
              <div className="w-3 h-3 rounded-full bg-white/10" />
              <div className="w-3 h-3 rounded-full bg-white/10" />
              <div className="w-3 h-3 rounded-full bg-white/10" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white/28">
              Project Detail
            </p>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex items-center justify-center w-7 h-7 rounded-sm border border-white/12 text-white/35 hover:text-white hover:border-white/40 hover:bg-white/[0.06] transition-all duration-200"
            >
              <X size={14} />
            </button>
          </div>

          {/* ── Scrollable body ── */}
          <div className="overflow-y-auto flex-1 px-7 py-6" style={{ scrollbarWidth: "thin" }}>

            {/* Meta chip */}
            <div className="flex items-center gap-2 mb-5">
              <span
                className="px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase border border-white/14 text-white/35"
              >
                {project.category}
              </span>
              <span className="text-[10px] font-mono text-white/22">{project.year}</span>
            </div>

            {/* Title */}
            <h2
              className="text-[1.55rem] font-bold tracking-tight leading-tight text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {project.title}
            </h2>

            {/* Short description */}
            <p className="text-[14px] font-medium text-white/60 leading-relaxed mb-6">
              {project.shortDesc}
            </p>

            {/* Divider */}
            <div className="h-px bg-white/[0.07] mb-6" />

            {/* Full detail */}
            <p className="text-[13.5px] text-white/42 leading-[1.85] mb-8">
              {project.detail}
            </p>

            {/* Tech Stack */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.28em] uppercase text-white/22 mb-3">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-[11.5px] font-medium border border-white/12 text-white/55 tracking-wide"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Footer bar ── */}
          <div
            className="flex items-center justify-between px-7 py-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.09)" }}
          >
            <p className="text-[11px] text-white/18 tracking-wide">
              Press <kbd className="font-mono text-white/30">Esc</kbd> to close
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase border border-white/16 text-white/45 hover:border-white hover:text-white transition-all duration-200"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
