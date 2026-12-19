import Resume from "../../resume/Resume_Nazik.pdf";
import { cvFileName, personalInfo, YEARS_EXPERIENCE } from "../../data/constants";
import { t } from "../../i18n";
import AvailabilityBadge from "../common/AvailabilityBadge";
import SocialLinks from "../common/SocialLinks";

const buttonBase =
  "inline-flex items-center justify-center whitespace-nowrap border-2 px-4 py-3 rounded-lg font-semibold text-sm sm:min-w-44 sm:px-7 sm:text-base transition-all duration-200 hover:scale-105";
const outlineButton =
  "border-gray-300 text-gray-800 hover:border-teal-500 hover:text-teal-600 dark:border-gray-600 dark:text-gray-100 dark:hover:border-teal-400 dark:hover:text-teal-400";

export default function Hero() {
  return (
    <section className="text-center pt-8 pb-4 dark:text-white">
      <AvailabilityBadge className="mx-auto mb-6 inline-flex xl:hidden" />
      <h1 className="text-5xl font-semibold tracking-tight text-teal-600 md:text-7xl">
        {personalInfo.name}
      </h1>
      <p className="mt-4 text-2xl font-medium md:text-3xl">{t("hero.title")}</p>
      <p className="mt-1 text-gray-500 dark:text-gray-400">
        {t("hero.stack")} | {personalInfo.location}
      </p>
      <p className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-gray-700 dark:text-gray-300">
        {t("hero.subtitle")} {t("hero.description", { years: YEARS_EXPERIENCE })}
      </p>

      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <a
          href="#services"
          className={`${buttonBase} w-full sm:w-auto border-transparent text-white bg-gradient-to-r from-teal-700 to-cyan-700 shadow-lg shadow-teal-700/25 hover:from-teal-800 hover:to-cyan-800`}
        >
          {t("hero.hireMe")}
        </a>
        {/* These two stay side by side at every width. */}
        <div className="flex w-full flex-nowrap gap-3 sm:w-auto sm:gap-4">
          <a
            href={Resume}
            download={cvFileName}
            className={`${buttonBase} ${outlineButton} flex-1 sm:flex-none`}
          >
            {t("hero.downloadCv")}
          </a>
          <a href="#portfolio" className={`${buttonBase} ${outlineButton} flex-1 sm:flex-none`}>
            {t("hero.viewProjects")}
          </a>
        </div>
      </div>
      <SocialLinks
        className="mt-8 flex justify-center gap-6 text-3xl text-gray-500 dark:text-gray-400"
        linkClassName="hover:text-teal-500 transition-colors"
      />
    </section>
  );
}
