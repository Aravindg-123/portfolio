import { motion } from "framer-motion";
import { aboutText, personalInfo } from "../data/portfolio";
import { MapPin, GraduationCap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  return (
    <section id="about" className="bg-panel relative border-t border-white/[0.05] py-28 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">

        <motion.p className="sec-label" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          01 · About
        </motion.p>

        <motion.h2
          className="text-3xl md:text-[2.6rem] font-bold leading-tight tracking-tight text-white mt-4 mb-16 max-w-2xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          Building things that matter — at the edge of AI and engineering.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">

          {/* Body text */}
          <motion.div className="space-y-5" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[14.5px] text-white/45 leading-[1.9] font-light">
              {aboutText}
            </p>
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={14} className="text-white/25 shrink-0" />
                <span className="text-[13px] text-white/35">{personalInfo.institution} · {personalInfo.degree}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="text-white/25 shrink-0" />
                <span className="text-[13px] text-white/35">Chennai, Tamil Nadu, India</span>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.12 }}
          >
            {[
              { value: "6+",  label: "Projects", desc: "End-to-end builds"       },
              { value: "3+",  label: "Certs",    desc: "IBM · NPTEL · CodeChef"  },
              { value: "1",   label: "Paper",    desc: "Biometric research"       },
            ].map(({ value, label, desc }) => (
              <div key={label} className="bg-card border border-white/[0.07] p-5 flex flex-col gap-1">
                <p
                  className="text-[2.1rem] font-bold text-white leading-none"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mt-1">{label}</p>
                <p className="text-[11px] text-white/20 leading-snug mt-0.5">{desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
