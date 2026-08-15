import { motion } from "framer-motion";
import { Code2, Monitor, Server, Database, Brain, Cpu } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { skills } from "../data/portfolio";

const icons = {
  Languages: Code2,
  Frontend: Monitor,
  "Backend & API": Server,
  Databases: Database,
  "AI & ML": Brain,
  "Hardware & Cloud": Cpu,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32 md:px-12 md:py-40 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title={
            <>
              My <span className="text-gradient">technical arsenal</span>
            </>
          }
          description="The tools and technologies I reach for across the stack — from languages to deployment."
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => {
            const Icon = icons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: (gi % 3) * 0.08 }}
                className="card card-hover group p-8 hover:bg-white/[0.05]"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-rose-500/20 text-red-300 ring-1 ring-white/10">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-white/90">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="cursor-default rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-white/55 transition-colors duration-200 hover:border-red-500/50 hover:bg-red-500/10 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
