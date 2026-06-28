import { motion } from "motion/react";
import { useTheme } from "../hooks/useTheme";
import Icon from "./ui/Icon";

const OPTIONS = [
  { value: "light", icon: "sun", label: "Light theme" },
  { value: "system", icon: "monitor", label: "System theme" },
  { value: "dark", icon: "moon", label: "Dark theme" },
];

export default function ThemeToggle({ className = "" }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`inline-flex items-center gap-0.5 rounded-xl border border-border bg-surface-2/60 p-0.5 ${className}`}
    >
      {OPTIONS.map((opt) => {
        const active = theme === opt.value;
        return (
          <button
            key={opt.value}
            role="radio"
            aria-checked={active}
            aria-label={opt.label}
            title={opt.label}
            onClick={() => setTheme(opt.value)}
            className={`relative grid h-8 w-8 place-items-center rounded-lg transition-colors ${
              active ? "text-accent" : "text-muted hover:text-fg"
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-pill"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-lg border border-border bg-surface shadow-sm"
              />
            )}
            <span className="relative">
              <Icon name={opt.icon} size={16} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
