import { motion } from "motion/react";
import { profile } from "../data/portfolio";
import Icon from "./ui/Icon";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/20 blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-3" />
            </span>
            Available for collaboration
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-5xl md:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 text-xl font-semibold text-gradient sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          <motion.p variants={item} className="mt-2 font-mono text-sm text-muted">
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {profile.blurb}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#projects"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:w-auto dark:text-black"
            >
              View my work
              <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-5 py-3 text-sm font-semibold text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              <Icon name="download" size={16} /> Resume
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-muted transition-colors hover:text-fg sm:w-auto"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-sm font-semibold text-fg">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-muted">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-border bg-surface-2/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-muted">engineer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-accent-2">const</span>{" "}
                <span className="text-fg">vaibhav</span>{" "}
                <span className="text-muted">=</span> {"{"}
                {"\n"}  <span className="text-accent">role</span>:{" "}
                <span className="text-accent-3">"Full-Stack Developer"</span>,{"\n"}  <span className="text-accent">frontend</span>: [
                <span className="text-accent-3">"React"</span>,{" "}
                <span className="text-accent-3">"Next.js"</span>,{" "}
                <span className="text-accent-3">"TypeScript"</span>],{"\n"}  <span className="text-accent">backend</span>: [
                <span className="text-accent-3">"Java"</span>,{" "}
                <span className="text-accent-3">"Spring Boot"</span>,{" "}
                <span className="text-accent-3">"NestJS"</span>],{"\n"}  <span className="text-accent">build</span>: [
                <span className="text-accent-3">"Gradle"</span>],{"\n"}  <span className="text-accent">data</span>: [
                <span className="text-accent-3">"MongoDB"</span>,{" "}
                <span className="text-accent-3">"Redis"</span>],{"\n"}  <span className="text-accent">ai</span>: [
                <span className="text-accent-3">"Claude"</span>,{" "}
                <span className="text-accent-3">"Copilot"</span>],{"\n"}  <span className="text-accent">ship</span>:{" "}
                <span className="text-accent-2">() =&gt;</span>{" "}
                <span className="text-accent-3">"clean, scalable code"</span>,
                {"\n"}
                {"}"};
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted md:flex"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="block h-8 w-5 rounded-full border border-border p-1"
        >
          <span className="block h-1.5 w-full rounded-full bg-accent" />
        </motion.span>
      </motion.a>
    </section>
  );
}
