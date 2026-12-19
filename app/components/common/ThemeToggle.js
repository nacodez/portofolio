import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";
import { t } from "../../i18n";

// The thumb, icons and label follow the "dark" class on <html> through CSS, so the saved theme
// shows correctly on first paint. Only aria-checked needs the React state.
export default function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label={t("nav.darkMode")}
      onClick={onToggle}
      className="group flex items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
    >
      <span
        aria-hidden="true"
        className="relative flex h-9 w-16 items-center justify-between rounded-full bg-gradient-to-r from-sky-200 to-amber-100 px-2 ring-1 ring-gray-300 transition-colors duration-300 group-hover:ring-teal-500 dark:from-indigo-950 dark:to-gray-800 dark:ring-gray-600 dark:group-hover:ring-teal-400"
      >
        <BsSunFill className="text-sm text-amber-500/70" />
        <BsMoonStarsFill className="text-sm text-indigo-300/70" />
        <span className="absolute left-1 top-1 flex h-7 w-7 translate-x-0 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 dark:translate-x-7 dark:bg-gray-900">
          <BsSunFill className="absolute text-base text-amber-500 transition-opacity duration-300 dark:opacity-0" />
          <BsMoonStarsFill className="absolute text-base text-indigo-300 opacity-0 transition-opacity duration-300 dark:opacity-100" />
        </span>
      </span>
      <span className="hidden w-10 text-left text-sm font-medium text-gray-700 dark:text-gray-300 md:inline">
        <span className="dark:hidden">{t("nav.light")}</span>
        <span className="hidden dark:inline">{t("nav.dark")}</span>
      </span>
    </button>
  );
}
