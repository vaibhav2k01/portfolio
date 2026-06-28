import { motion } from "motion/react";

export default function SectionHeading({ index, kicker, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <span className="font-mono text-sm text-accent">{index}</span>
        <span className="font-mono text-sm uppercase tracking-[0.2em] text-muted">
          {kicker}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-3 text-3xl font-bold tracking-tight text-fg md:text-4xl"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 max-w-2xl text-muted"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
