import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { Github, Linkedin, Leetcode } from "../components/icons";
import { personalInfo } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

function useRotatingRole(roles, interval = 2400) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    return () => clearInterval(t);
  }, [roles.length, interval]);
  return roles[index];
}

export default function Hero() {
  const role = useRotatingRole(personalInfo.roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-36 md:px-12"
    >
      {/* Centered radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[120px]"
        style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.14), transparent 65%)" }}
      />

      <div className="relative flex w-full max-w-3xl flex-col items-center text-center">
        {/* Availability badge */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-1.5 text-[12px] font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for internships & collaborations
          </span>
        </motion.div>

        {/* Name */}
        <h1 className="font-display text-[clamp(3.4rem,10vw,6.5rem)] font-bold leading-[1.05] tracking-tight">
          <motion.span custom={1} variants={fadeUp} initial="hidden" animate="visible">
            {personalInfo.firstName}{" "}
          </motion.span>
          <motion.span
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-gradient-animated"
          >
            {personalInfo.lastName}
          </motion.span>
        </h1>

        {/* Rotating role */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex h-9 items-center gap-3"
        >
          <span className="h-6 w-[3px] rounded-full bg-gradient-to-b from-red-400 to-rose-500" />
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={role}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg font-medium text-white/80 md:text-xl"
              >
                {role}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-7 max-w-xl text-[15px] font-normal leading-relaxed md:text-base"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          Computer Science student building AI-integrated software that
          ships — from React and Node.js web apps to computer-vision and hardware-cloud systems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-500 px-6 py-3 text-[14px] font-semibold text-white shadow-[0_0_28px_rgba(239,68,68,0.4)] transition-all duration-300 hover:shadow-[0_0_44px_rgba(239,68,68,0.6)] hover:brightness-110"
          >
            <Sparkles size={16} />
            View Projects
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-[14px] font-medium text-white/70 transition-all duration-300 hover:border-white/40 hover:text-white"
          >
            <Mail size={16} />
            Get in touch
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-14 flex flex-col items-center gap-5 sm:flex-row sm:gap-0"
        >
          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: <Github size={17} />, label: "GitHub" },
              { href: personalInfo.linkedin, icon: <Linkedin size={17} />, label: "LinkedIn" },
              { href: personalInfo.leetcode, icon: <Leetcode size={17} />, label: "LeetCode" },
            ].map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white/50 transition-all duration-300 hover:-translate-y-1 hover:border-red-400/50 hover:text-white hover:shadow-[0_8px_24px_rgba(239,68,68,0.3)]"
              >
                {icon}
              </a>
            ))}
          </div>
          <span className="hidden h-px w-12 bg-white/10 sm:block" />
          <a
            href={`mailto:${personalInfo.email}`}
            className="font-mono text-[13px] text-white/35 transition-colors duration-300 hover:text-white/80"
          >
            {personalInfo.email}
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/30 transition-colors hover:text-white/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll to about"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  );
}
