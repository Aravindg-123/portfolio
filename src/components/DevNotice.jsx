import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Construction } from "lucide-react";

export default function DevNotice() {
  const [visible, setVisible] = useState(false);

  // Slight delay so it doesn't fire before the page renders
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60]"
            style={{ backgroundColor: "rgba(0,0,0,0.60)", backdropFilter: "blur(6px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setVisible(false)}
          />

          {/* Dialog */}
          <motion.div
            className="fixed inset-0 z-[61] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-[480px]"
              style={{
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.13)",
                boxShadow: "0 40px 90px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04)",
              }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Title bar */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="flex items-center gap-2.5">
                  <Construction size={14} className="text-white/40" />
                  <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-white/35">
                    Under Development
                  </span>
                </div>
                <button
                  onClick={() => setVisible(false)}
                  aria-label="Dismiss"
                  className="p-1.5 border border-white/10 text-white/30 hover:text-white hover:border-white/35 transition-all duration-200"
                >
                  <X size={13} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-7 space-y-4">
                <p
                  className="text-[1.15rem] font-bold text-white leading-snug"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  This website is a work in progress.
                </p>
                <p className="text-[13.5px] text-white/45 leading-[1.85]">
                  As a developer with barely enough time, I wish I could build something
                  truly spectacular — and I intend to. But with the time I have right now,
                  this is the best I can offer. Rest assured, I&apos;ll keep improving it.
                </p>
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
              >
                <p className="text-[11px] text-white/18 tracking-wide">— Aravind G</p>
                <motion.button
                  onClick={() => setVisible(false)}
                  className="px-5 py-2 bg-white text-black text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white/85 transition-colors duration-200"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Got it
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
