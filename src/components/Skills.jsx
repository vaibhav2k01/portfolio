import { motion } from "motion/react";
import { skillGroups } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="02"
        kicker="Skills"
        title="A toolkit across modern application stacks"
        subtitle="From React interfaces and Java Spring Boot services to data platforms, cloud tooling, and AI-assisted development."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6"
          >
            {/* Accent glow on hover */}
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
              style={{ background: group.accent }}
            />

            <div className="mb-4 flex items-center gap-3">
              <span
                className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2"
                style={{ color: group.accent }}
              >
                <Icon name={group.icon} size={22} />
              </span>
              <h3 className="text-lg font-semibold text-fg">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-surface-2/80 px-3 py-1.5 font-mono text-[13px] text-fg-soft transition-colors group-hover:border-[color:var(--c)]"
                  style={{ "--c": group.accent }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
