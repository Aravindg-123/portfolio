import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-20 mx-auto flex max-w-4xl flex-col items-center text-center"
    >
      <p className="sec-label mb-5 inline-flex items-center gap-3">
        <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-red-400 to-rose-500" />
        {index} — {eyebrow}
        <span className="h-[3px] w-6 rounded-full bg-gradient-to-r from-rose-500 to-red-400" />
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-[2.6rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && <p className="mt-6 max-w-2xl text-[15px] font-light leading-relaxed text-white/40">{description}</p>}
    </motion.div>
  );
}
