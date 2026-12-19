"use client";

import { useCallback, useEffect, useState } from "react";
import { getStoredTheme, storeTheme } from "../lib/theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

const applyTheme = (dark) => document.documentElement.classList.toggle("dark", dark);

/** Follows the device theme until the visitor picks one with the toggle; then remembers that choice. */
export function useTheme() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // The inline script in layout.js has already set the class, so read it back.
    setDarkMode(document.documentElement.classList.contains("dark"));

    const media = window.matchMedia(DARK_QUERY);
    const onDeviceChange = (event) => {
      if (getStoredTheme()) return;
      applyTheme(event.matches);
      setDarkMode(event.matches);
    };
    media.addEventListener("change", onDeviceChange);
    return () => media.removeEventListener("change", onDeviceChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    applyTheme(next);
    storeTheme(next ? "dark" : "light");
    setDarkMode(next);
  }, []);

  return { darkMode, toggleTheme };
}
