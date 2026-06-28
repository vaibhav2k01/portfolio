import { motion } from "motion/react";
import { about } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="01" kicker="About" title="Engineer across the full stack — and the hardware" />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-base leading-relaxed text-muted"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border bg-surface/60 p-6"
        >
          <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">
            What I bring
          </h3>
          <ul className="space-y-3">
            {about.highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-3 text-sm text-fg-soft"
              >
                <span className="mt-0.5 text-accent-3">
                  <Icon name="arrow" size={16} />
                </span>
                {h}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
