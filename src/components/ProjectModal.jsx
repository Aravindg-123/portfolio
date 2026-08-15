import { motion } from "framer-motion";
import { X, Layers, Calendar } from "lucide-react";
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
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <motion.div
          className="ring-glow pointer-events-auto relative flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-[#0c0e18] shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          {/* Header */}
          <div className="relative overflow-hidden px-7 pb-6 pt-7">
            <div
              className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full opacity-25 blur-2xl"
              style={{ background: "radial-gradient(circle, #ef4444, transparent 70%)" }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
            <div className="flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/25 to-rose-500/25 text-[26px] ring-1 ring-white/10">
                {project.emoji}
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 text-white/40 transition-all duration-200 hover:border-white/30 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 font-semibold uppercase tracking-widest text-red-200">
                <Layers size={11} />
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-white/30">
                <Calendar size={11} />
                {project.year}
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-white">
              {project.title}
            </h2>
          </div>

          {/* Body */}
          <div className="overflow-y-auto px-7 py-6">
            <p className="text-[14px] font-medium leading-relaxed text-white/65">{project.shortDesc}</p>
            <div className="my-6 h-px bg-gradient-to-r from-red-500/40 via-white/10 to-transparent" />
            <p className="text-[13.5px] font-light leading-[1.9] text-white/45">{project.detail}</p>

            <p className="sec-label mb-3 mt-8">Tech Stack</p>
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

          {/* Footer */}
          <div className="relative px-7 py-4">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
            <div className="flex items-center justify-between">
              <p className="text-[11px] text-white/25">
                Press <kbd className="rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-white/45">Esc</kbd> to close
              </p>
              <button
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-red-500 to-rose-500 px-5 py-2 text-[11.5px] font-semibold text-white transition-all duration-200 hover:brightness-110"
              >
                Done
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
