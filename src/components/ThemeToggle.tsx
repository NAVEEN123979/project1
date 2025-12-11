import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useApp();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render placeholder to match SSR output
    return <button className="p-2 border rounded bg-white/5">🌞</button>;
  }

  return (
    <button aria-label="Toggle theme" onClick={toggleTheme} className="p-2 border rounded bg-white/5">
      {theme === "light" ? "🌞" : "🌜"}
    </button>
  );
};

