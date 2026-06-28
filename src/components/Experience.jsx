import { motion } from "motion/react";
import { timeline } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="03"
        kicker="Experience & Education"
        title="Shipping enterprise software with AI in the loop"
        subtitle="Enterprise full-stack delivery at HCLSoftware, alongside a B.Sc. at BITS Pilani — full-stack work paired with AI-assisted workflows."
      />

      <div className="relative">
        {/* Timeline rail */}
        <div className="absolute left-0 top-2 hidden h-full w-px bg-gradient-to-b from-accent via-border to-transparent md:block md:left-[7px]" />

        <div className="space-y-10">
          {timeline.map((job, i) => {
            const isEdu = job.type === "education";
            return (
            <motion.div
              key={job.company + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative md:pl-12"
            >
              {/* Node */}
              <span
                className={`absolute left-0 top-2 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 bg-base md:block md:left-[7px] ${
                  isEdu ? "border-accent-2" : "border-accent"
                }`}
              />

              <div className="rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-accent/40">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                      <span className={isEdu ? "text-accent-2" : "text-accent"}>
                        <Icon name={isEdu ? "map" : "briefcase"} size={18} />
                      </span>
                      {job.role}
                    </h3>
                    <p className="mt-0.5 font-mono text-sm text-accent-2">
                      {job.company}
                      {job.context && <span className="text-muted"> · {job.context}</span>}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                    <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
                      {job.period}
                    </span>
                    <p className="text-xs text-muted">{job.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">{job.summary}</p>

                <ul className="mt-4 space-y-2">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-fg-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
