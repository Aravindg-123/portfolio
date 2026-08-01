import { motion } from "framer-motion";
import { Link2, ExternalLink, Mail, ArrowUpRight } from "lucide-react";
import { personalInfo } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-panel border-t border-white/[0.06] pt-28 pb-12 px-8 md:px-16 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">

        <motion.p
          className="sec-label mb-3"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          05 · Contact
        </motion.p>

        {/* Big CTA */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="mb-14"
        >
          <h2
            className="text-[clamp(2.6rem,6.5vw,5.5rem)] font-bold leading-[1.06] tracking-tight text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Let's build
            <br />
            <span className="text-white/20">something.</span>
          </h2>
          <motion.a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2.5 group"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
          >
            <span className="text-base md:text-lg font-light text-white/35 group-hover:text-white/70 transition-colors duration-250">
              {personalInfo.email}
            </span>
            <ArrowUpRight
              size={18}
              className="text-white/20 group-hover:text-white/55 transition-all duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-t border-white/[0.06] pt-7"
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        >
          <p className="text-[11px] text-white/18 tracking-wide">
            © {year} {personalInfo.name} · Crafted with precision.
          </p>
          <div className="flex items-center gap-5">
            {[
              { href: personalInfo.github,            icon: <Link2       size={15} />, label: "GitHub"   },
              { href: personalInfo.linkedin,          icon: <ExternalLink size={15} />, label: "LinkedIn" },
              { href: `mailto:${personalInfo.email}`, icon: <Mail        size={15} />, label: "Email"    },
            ].map(({ href, icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-white/22 hover:text-white/80 transition-colors duration-250"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.88 }}
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
