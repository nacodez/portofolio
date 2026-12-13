import Resume from "../../resume/Resume_Nazik.pdf";
import { cvFileName, personalInfo } from "../../data/constants";
import { t } from "../../i18n";
import AvailabilityBadge from "../common/AvailabilityBadge";
import SocialLinks from "../common/SocialLinks";

const buttonBase =
  "inline-flex items-center px-7 py-3 rounded-lg font-semibold text-base transition-all duration-200 hover:scale-105";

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
        {t("hero.subtitle")} {t("hero.description")}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#portfolio"
          className={`${buttonBase} text-white bg-gradient-to-r from-teal-500 to-cyan-500 shadow-lg shadow-teal-500/25 hover:from-teal-600 hover:to-cyan-600`}
        >
          {t("hero.viewProjects")}
        </a>
        <a
          href={Resume}
          download={cvFileName}
          className={`${buttonBase} border-2 border-gray-300 text-gray-800 hover:border-teal-500 hover:text-teal-600 dark:border-gray-600 dark:text-gray-100 dark:hover:border-teal-400 dark:hover:text-teal-400`}
        >
          {t("hero.downloadCv")}
        </a>
      </div>
      <SocialLinks
        className="mt-8 flex justify-center gap-6 text-3xl text-gray-500 dark:text-gray-400"
        linkClassName="hover:text-teal-500 transition-colors"
      />
    </section>
  );
}
