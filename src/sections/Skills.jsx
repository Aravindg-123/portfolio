import { motion } from "framer-motion";
import { skills } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const tagVariants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.022, duration: 0.3 },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="bg-panel border-t border-white/[0.05] py-28 px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">

        <motion.p className="sec-label" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          03 · Skills
        </motion.p>

        <motion.h2
          className="text-3xl md:text-[2.5rem] font-bold leading-tight tracking-tight text-white mt-4 mb-14"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          Technical Arsenal
        </motion.h2>

        <div>
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              className="grid grid-cols-1 md:grid-cols-[190px_1fr] gap-5 md:gap-10 items-start border-t border-white/[0.06] py-9"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-30px" }}
            >
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/28 pt-0.5">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    custom={gi * 8 + ii}
                    variants={tagVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000", borderColor: "#ffffff" }}
                    className="px-3.5 py-1.5 text-[12px] font-medium border border-white/[0.1] text-white/50 cursor-default bg-white/[0.03] transition-colors duration-200"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
          <div className="border-t border-white/[0.06]" />
        </div>
      </div>
    </section>
  );
}
