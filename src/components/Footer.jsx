import { profile } from "../data/portfolio";
import Icon from "./ui/Icon";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 md:flex-row md:px-8">
        <p className="font-mono text-xs text-muted">
          © {profile.name} · Built with React, Tailwind & Motion
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="GitHub"
          >
            <Icon name="github" size={18} />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" size={18} />
          </a>
          <a
            href={profile.socials.email}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
            aria-label="Email"
          >
            <Icon name="mail" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
