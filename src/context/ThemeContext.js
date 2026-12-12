"use client";

import { createContext, useCallback, useContext, useMemo } from "react";

const ThemeContext = createContext(null);

// The "dark" class on <html> is the single source of truth.
// layout.js sets it before the first paint; this only switches and saves it.
export function ThemeProvider({ children }) {
  const toggleTheme = useCallback(() => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  }, []);

  const value = useMemo(() => ({ toggleTheme }), [toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
