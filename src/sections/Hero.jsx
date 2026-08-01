import { motion, useScroll, useTransform } from "framer-motion";
import { Link2, ExternalLink, Mail, ArrowDown } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import { useRef } from "react";

const letterVariants = {
  hidden: { opacity: 0, y: 70, skewY: 5 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { delay: i * 0.038, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const nameParts = personalInfo.name.split("");

  return (
    <section
      ref={ref}
      id="hero"
      className="bg-main noise relative min-h-screen flex flex-col justify-center items-start px-8 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Fine grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px)," +
            "linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Large visible AG monogram */}
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none hidden lg:block"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(220px, 30vw, 460px)",
          fontWeight: 900,
          color: "rgba(255,255,255,0.10)",
          lineHeight: 1,
          letterSpacing: "-0.04em",
          userSelect: "none",
          paddingRight: "0px",
          paddingBottom: "0px",
        }}
      >
        AG
      </div>

      {/* Radial glow behind name */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "55vw",
          height: "55vw",
          maxWidth: 700,
          maxHeight: 700,
          background: "radial-gradient(ellipse, rgba(255,255,255,0.038) 0%, transparent 65%)",
          transform: "translate(-30%, -50%)",
        }}
      />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl pt-16">
        {/* Pre-label — slides in from left */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="w-7 h-px bg-white/20" />
          <p className="sec-label">Available for opportunities · 2026</p>
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden mb-7">
          <div className="flex flex-wrap" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {nameParts.map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="text-[clamp(3.8rem,9.5vw,8rem)] font-bold leading-[1.04] tracking-tight text-white"
                style={{
                  display: char === " " ? "block" : "inline-block",
                  width: char === " " ? "0.3em" : "auto",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Headline — slides in from right */}
        <motion.p
          className="text-[15px] md:text-base font-light text-white/45 tracking-wide max-w-lg mb-12 leading-relaxed"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          {personalInfo.headline}
        </motion.p>

        {/* Hairline divider */}
        <motion.div
          className="w-14 h-px bg-white/15 mb-12"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.78 }}
        />

        {/* Link buttons */}
        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.88 }}
        >
          {[
            { href: personalInfo.github,             icon: <Link2      size={13} />, label: "GitHub"    },
            { href: personalInfo.linkedin,           icon: <ExternalLink size={13} />, label: "LinkedIn"  },
            { href: `mailto:${personalInfo.email}`,  icon: <Mail       size={13} />, label: personalInfo.email },
          ].map(({ href, icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 border border-white/14 text-white/45 text-[12px] font-medium tracking-wide hover:border-white/50 hover:text-white/85 transition-all duration-250 bg-white/[0.03]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              {icon}
              {label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-9 left-8 md:left-16 lg:left-24 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div
          className="w-px h-8 bg-white/15"
          animate={{ scaleY: [1, 0.35, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          style={{ originY: 0 }}
        />
        <span className="sec-label" style={{ letterSpacing: "0.28em" }}>Scroll</span>
      </motion.div>
    </section>
  );
}
