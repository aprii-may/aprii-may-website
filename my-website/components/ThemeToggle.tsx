"use client";

import { MoonIcon, SunIcon } from "@/components/Icons";
import PopButton from "@/components/PopButton";

function switchTheme() {
  const settings = document.documentElement.dataset;
  settings.theme = settings.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", settings.theme);
}

// Sun = light mode, moon = dark mode. Click to swap.
export default function ThemeToggle() {
  return (
    <PopButton
      label="Switch between light and dark mode"
      onClick={switchTheme}
      className="p-1.5"
    >
      <SunIcon className="size-6.5 dark:hidden" />
      <MoonIcon className="hidden size-6.5 dark:block" />
    </PopButton>
  );
}
