import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

/* Full detail card — used for featured projects. */
function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/0 via-transparent to-accent-2/0 opacity-0 transition-opacity duration-500 group-hover:from-accent/5 group-hover:to-accent-2/10 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-surface-2 text-accent">
          <Icon name={project.icon} size={24} />
        </span>
        <div className="flex gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              aria-label={`${project.title} on GitHub`}
            >
              <Icon name="github" size={18} />
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              aria-label={`${project.title} live demo`}
            >
              <Icon name="external" size={18} />
            </a>
          )}
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-surface-2/80 px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="relative mt-3 text-xl font-semibold text-fg">{project.title}</h3>
      <p className="relative mt-1 text-sm text-accent-2">{project.tagline}</p>

      <div className="relative mt-4 space-y-3 text-sm">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted">Challenge</span>
          <p className="mt-1 leading-relaxed text-fg-soft">{project.challenge}</p>
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted">Impact</span>
          <p className="mt-1 leading-relaxed text-fg-soft">{project.impact}</p>
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-4">
        {project.stack.map((t, i) => (
          <span key={t} className="flex items-center gap-2">
            {i > 0 && <span className="text-border">/</span>}
            <span className="font-mono text-xs text-accent">{t}</span>
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/* Compact row — used for the "more" projects so the section stays short. */
function CompactCard({ project, index }) {
  return (
    <motion.a
      href={project.links.github || "#"}
      target={project.links.github ? "_blank" : undefined}
      rel="noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col rounded-xl border border-border bg-surface/40 p-5 transition-colors hover:border-accent/40"
    >
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-2 text-accent">
          <Icon name={project.icon} size={18} />
        </span>
        <span className="text-muted transition-colors group-hover:text-accent">
          <Icon name={project.links.github ? "github" : "arrow"} size={16} />
        </span>
      </div>
      <h4 className="mt-3 text-base font-semibold text-fg">{project.title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-muted">{project.tagline}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((t) => (
          <span key={t} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-accent">
            {t}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-2/10 blur-[120px]" />
      <SectionHeading
        index="04"
        kicker="Projects"
        title="Selected work — full-stack, AI tooling & IoT"
        subtitle="A few highlights up front, framed by challenge, stack, and impact. Expand for more."
      />

      {/* Featured — full cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      {/* More — compact, collapsed by default */}
      {more.length > 0 && (
        <div className="mt-10">
          <AnimatePresence initial={false}>
            {showMore && (
              <motion.div
                key="more"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <div className="grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
                  {more.map((p, i) => (
                    <CompactCard key={p.title} project={p} index={i} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center">
            <button
              onClick={() => setShowMore((v) => !v)}
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {showMore ? "Show less" : `Show ${more.length} more projects`}
              <motion.span
                animate={{ rotate: showMore ? -90 : 90 }}
                transition={{ duration: 0.3 }}
                className="inline-flex"
              >
                <Icon name="arrow" size={16} />
              </motion.span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
