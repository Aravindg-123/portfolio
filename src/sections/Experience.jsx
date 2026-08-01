import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import { BookOpen, Award, FlaskConical } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Experience() {
  return (
    <section id="experience" className="bg-main border-t border-white/[0.05] py-28 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">

        <motion.p className="sec-label" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          04 · Experience &amp; Research
        </motion.p>

        <motion.h2
          className="text-3xl md:text-[2.5rem] font-bold leading-tight tracking-tight text-white mt-4 mb-14"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          Credentials
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Research */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-2.5 mb-5">
              <FlaskConical size={13} className="text-white/28" />
              <h3 className="text-[10px] font-bold tracking-[0.28em] uppercase text-white/28">Research Publication</h3>
            </div>
            <div className="bg-card border border-white/[0.07] p-6 space-y-3">
              <p
                className="text-[15px] font-semibold text-white/80 leading-snug"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {experience.research.title}
              </p>
              <p className="text-[13px] text-white/40 leading-[1.8]">
                {experience.research.description}
              </p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.12 }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <Award size={13} className="text-white/28" />
              <h3 className="text-[10px] font-bold tracking-[0.28em] uppercase text-white/28">Certifications</h3>
            </div>
            <div className="space-y-2.5">
              {experience.certifications.map((cert, i) => (
                <motion.div
                  key={cert}
                  className="bg-card border border-white/[0.07] p-5 flex items-start gap-4 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-250"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.14 }}
                >
                  <span className="text-[10px] font-mono text-white/18 mt-0.5 shrink-0">0{i + 1}</span>
                  <div className="flex items-start gap-2.5">
                    <BookOpen size={12} className="text-white/22 mt-0.5 shrink-0" />
                    <p className="text-[13px] text-white/50 leading-relaxed">{cert}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
