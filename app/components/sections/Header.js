import { BsFillMoonStarsFill } from "react-icons/bs";
import { navSections } from "../../data/constants";
import { t } from "../../i18n";
import AvailabilityBadge from "../common/AvailabilityBadge";

export default function Header({ darkMode, onToggleDarkMode }) {
  return (
    <nav className="lg:sticky lg:top-0 z-50 -mx-10 md:-mx-20 lg:-mx-40 px-10 md:px-20 lg:px-40 py-6 flex items-center justify-between bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-transparent lg:border-gray-100 dark:lg:border-gray-800">
      <div className="flex items-center gap-4">
        <p className="text-xl dark:text-white">{t("nav.brand")}</p>
        <AvailabilityBadge className="hidden xl:inline-flex" />
      </div>
      <ul className="flex items-center gap-8">
        {navSections.map((id) => (
          <li key={id} className="hidden lg:block">
            <a
              href={`#${id}`}
              className="whitespace-nowrap text-gray-700 hover:text-teal-600 dark:text-gray-300 dark:hover:text-teal-400"
            >
              {t(`nav.${id}`)}
            </a>
          </li>
        ))}
        <li className="lg:hidden">
          <a
            href="#contact"
            className="rounded-full border border-teal-500 px-4 py-1.5 text-sm font-medium text-teal-600 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-900/30"
          >
            {t("nav.contact")}
          </a>
        </li>
        <li>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={t(darkMode ? "nav.toLightMode" : "nav.toDarkMode")}
          >
            <BsFillMoonStarsFill className="text-2xl dark:text-white" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
