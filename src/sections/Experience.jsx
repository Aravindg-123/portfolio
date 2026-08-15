import { motion } from "framer-motion";
import { FlaskConical, Award, BadgeCheck, BookOpen } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-32 md:px-12 md:py-40 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={
            <>
              Research & <span className="text-gradient">credentials</span>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Research */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="ring-glow flex flex-col rounded-3xl bg-white/[0.03] p-9"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/25 to-rose-500/25 text-red-300 ring-1 ring-white/10">
                <FlaskConical size={17} />
              </span>
              <div>
                <p className="sec-label">{experience.research.tag}</p>
                <p className="font-mono text-[11px] text-white/30">{experience.research.year}</p>
              </div>
            </div>

            <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-white">
              {experience.research.title}
            </h3>
            <p className="mt-4 flex-1 text-[13.5px] font-light leading-[1.85] text-white/40">
              {experience.research.description}
            </p>

            <div className="mt-9 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/25 bg-red-500/[0.08] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-red-200">
              <BookOpen size={12} />
              Biometric Iris Security
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="mb-7 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/25 to-rose-500/25 text-red-300 ring-1 ring-white/10">
                <Award size={17} />
              </span>
              <p className="sec-label">Certifications</p>
            </div>

            <div className="flex flex-col gap-4">
              {experience.certifications.map((cert, i) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09 + 0.1 }}
                  className="card card-hover group flex items-start gap-4 p-6 hover:bg-white/[0.05]"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                    <BadgeCheck size={15} />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-medium leading-relaxed text-white/70">{cert}</p>
                    <p className="mt-1 font-mono text-[10.5px] text-white/25">Credential 0{i + 1}</p>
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
