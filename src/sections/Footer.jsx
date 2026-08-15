import { motion } from "framer-motion";
import { Mail, ArrowUpRight, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "../components/icons";
import { personalInfo } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden px-6 pb-12 pt-40 md:px-12 lg:px-24">
      {/* Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[100px]"
        style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.22), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
          <p className="sec-label mb-6 inline-flex items-center gap-3">
            <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-red-400 to-rose-500" />
            05 — Contact
            <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-rose-500 to-red-400" />
          </p>
          <h2 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[1.06] tracking-tight">
            Have an idea?
            <br />
            <span className="text-gradient-animated">Let&apos;s build it together.</span>
          </h2>

          <motion.a
            href={`mailto:${personalInfo.email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-500 via-rose-500 to-rose-600 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_0_40px_rgba(239,68,68,0.45)] transition-shadow duration-300 hover:shadow-[0_0_64px_rgba(239,68,68,0.65)]"
          >
            <Mail size={17} />
            {personalInfo.email}
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>

        {/* Hairline divider */}
        <div className="mt-28 h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <p className="text-[12px] text-white/25">
            © {year} {personalInfo.name}. Crafted with React & Tailwind.
          </p>

          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: <Github size={16} />, label: "GitHub" },
              { href: personalInfo.linkedin, icon: <Linkedin size={16} />, label: "LinkedIn" },
            ].map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/40 transition-all duration-300 hover:-translate-y-1 hover:border-red-400/50 hover:text-white"
              >
                {icon}
              </a>
            ))}
            <a
              href="#hero"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-500 text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
