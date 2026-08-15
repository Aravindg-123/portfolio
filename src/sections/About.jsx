import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { aboutText, highlights, stats, personalInfo } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:px-12 md:py-40 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Building products at the <span className="text-gradient">edge of AI & engineering</span>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          {/* Narrative */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[15px] font-light leading-[2] text-white/50">{aboutText}</p>

            <div className="mt-10 flex flex-col gap-4 text-[13.5px] text-white/55">
              <span className="flex items-center gap-2.5">
                <GraduationCap size={15} className="shrink-0 text-red-300/70" />
                {personalInfo.institution}
              </span>
              <span className="flex items-center gap-2.5">
                <MapPin size={15} className="shrink-0 text-red-300/70" />
                {personalInfo.location}
              </span>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="flex flex-col gap-5">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card card-hover group relative p-6 hover:bg-white/[0.05]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-500/20 to-rose-500/20 text-[13px] font-bold text-red-200 ring-1 ring-white/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-white/90">{h.title}</h3>
                </div>
                <p className="mt-3 pl-12 text-[13px] font-light leading-relaxed text-white/40">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="ring-glow rounded-2xl bg-white/[0.03] px-6 py-10 text-center transition-colors duration-300 hover:bg-white/[0.05]"
            >
              <p className="font-display text-[2.6rem] font-bold leading-none text-gradient">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-widest text-white/55">{s.label}</p>
              <p className="mt-1.5 text-[12px] text-white/30">{s.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
