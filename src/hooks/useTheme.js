import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";
const MQ = "(prefers-color-scheme: dark)";

// 'light' | 'dark' | 'system'
function getStored() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "system";
  } catch {
    return "system";
  }
}

function apply(theme) {
  const prefersDark = window.matchMedia(MQ).matches;
  const dark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", dark);
}

export function useTheme() {
  const [theme, setThemeState] = useState(getStored);

  // Apply whenever the choice changes.
  useEffect(() => {
    apply(theme);
  }, [theme]);

  // While in "system" mode, follow OS-level changes live.
  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia(MQ);
    const handler = () => apply("system");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const setTheme = useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage failures (private mode, etc.) */
    }
    setThemeState(next);
  }, []);

  return { theme, setTheme };
}
