import { motion } from "motion/react";
import { profile } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

const channels = [
  { name: "Email", icon: "mail", href: profile.socials.email, value: profile.email },
  { name: "GitHub", icon: "github", href: profile.socials.github, value: "@vaibhav2k01" },
  { name: "LinkedIn", icon: "linkedin", href: profile.socials.linkedin, value: "in/vaibhav-saini-972382220" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="05" kicker="Contact" title="Let's build something" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-2/15 blur-[100px]" />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-fg md:text-3xl">
              Have a project, role, or idea in mind?
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              I'm open to full-stack engineering work, AI-driven development, and interesting
              hardware problems. Drop a line — I usually reply quickly.
            </p>
            <a
              href={profile.socials.email}
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 text-sm font-semibold text-white dark:text-black transition-transform hover:-translate-y-0.5"
            >
              <Icon name="mail" size={18} /> Say hello
              <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            {channels.map((c, i) => (
              <motion.a
                key={c.name}
                href={c.href}
                target={c.icon === "mail" ? undefined : "_blank"}
                rel="noreferrer"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-2/60 px-5 py-4 transition-colors hover:border-accent/50"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-base text-accent transition-colors group-hover:text-accent-2">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-fg">{c.name}</span>
                    <span className="block truncate font-mono text-xs text-muted">{c.value}</span>
                  </span>
                </span>
                <span className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                  <Icon name="arrow" size={18} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
