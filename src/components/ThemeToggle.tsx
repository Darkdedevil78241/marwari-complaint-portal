"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-10 h-10"></div>; // Placeholder space

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-xl flex items-center justify-center transform hover:scale-105"
      aria-label="Toggle Dark Mode"
    >
      {/* Flips the logic: Shows Moon when Dark, Shows Sun when Light */}
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}