"use client";

import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun, Monitor } from "lucide-react";
import { useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="relative">
      <button
        onClick={toggleOpen}
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
        aria-label="Toggle theme"
      >
        {theme === "light" ? <Sun size={20} /> : theme === "dark" ? <Moon size={20} /> : <Monitor size={20} />}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg z-50 min-w-32 flex flex-col gap-1">
          <button
            onClick={() => { setTheme("light"); setIsOpen(false); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${theme === "light" ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
          >
            <Sun size={16} /> Light
          </button>
          <button
            onClick={() => { setTheme("dark"); setIsOpen(false); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${theme === "dark" ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
          >
            <Moon size={16} /> Dark
          </button>
          <button
            onClick={() => { setTheme("system"); setIsOpen(false); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${theme === "system" ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`}
          >
            <Monitor size={16} /> System
          </button>
        </div>
      )}
    </div>
  );
}
