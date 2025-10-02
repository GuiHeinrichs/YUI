"use client";
import React, { useState } from "react";
import { useTheme } from "next-themes";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isChanging, setIsChanging] = useState(false);
  const next = theme === "dark" ? "light" : "dark";

  const handleThemeChange = () => {
    setIsChanging(true);
    setTimeout(() => {
      setTheme(next);
      setTimeout(() => setIsChanging(false), 150);
    }, 150);
  };

  return (
    <button
      onClick={handleThemeChange}
      className="rounded-md border px-3 py-1 text-sm hover:bg-cafe-100 dark:hover:bg-cafe-800 transition-all duration-300 active:scale-95"
    >
      <span
        className={`transition-opacity duration-150 ${
          isChanging ? "opacity-0" : "opacity-100"
        }`}
      >
        {theme === "dark" ? "🌞" : "🌙"}
      </span>
    </button>
  );
};
