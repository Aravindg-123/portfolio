import { useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { personalInfo } from "../data/portfolio";

const links = [
  { href: "#about",      label: "About"   },
  { href: "#projects",   label: "Work"    },
  { href: "#skills",     label: "Skills"  },
  { href: "#experience", label: "Exp"     },
  { href: "#contact",    label: "Contact" },
];

export default function Navbar() {
  const [hidden,   setHidden]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
    setHidden(y > lastY.current && y > 150);
    lastY.current = y;
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40"
      animate={{ y: hidden ? -72 : 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="px-8 md:px-16 lg:px-24 h-[60px] flex items-center justify-between"
        style={{
          backgroundColor: scrolled ? "rgba(8,8,8,0.9)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          transition: "background-color 0.4s, border-color 0.4s, backdrop-filter 0.4s",
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          className="text-[13px] font-bold tracking-[0.3em] uppercase text-white/70 hover:text-white transition-colors duration-200"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          AG
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/30 hover:text-white transition-colors duration-250"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={`mailto:${personalInfo.email}`}
          className="hidden md:inline-flex items-center px-4 py-2 border border-white/20 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/55 hover:border-white hover:text-white transition-all duration-250"
        >
          Hire Me
        </a>
      </div>
    </motion.header>
  );
}
