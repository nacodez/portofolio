import { YEARS_EXPERIENCE, highlightIds } from "../../data/constants";
import { t } from "../../i18n";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

export default function Highlights() {
  return (
    <Section id="highlights" className="py-10">
      <SectionHeader title={t("highlights.title")} />
      <ul className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm divide-y divide-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:divide-gray-700">
        {highlightIds.map((id) => (
          <li key={id} className="flex items-center gap-6 px-6 py-5 sm:px-8">
            <span className="w-28 shrink-0 text-2xl font-bold text-teal-600 sm:w-40 sm:text-3xl dark:text-teal-400">
              {t(`highlights.${id}.metric`, { years: YEARS_EXPERIENCE })}
            </span>
            <p className="text-gray-700 dark:text-gray-300">{t(`highlights.${id}.description`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
