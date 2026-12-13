import { t } from "../../i18n";

export default function ExperienceTimeline({ experiences }) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-cyan-400 to-teal-300 hidden md:block" />
      <div className="space-y-10">
        {experiences.map((experience) => (
          <div key={experience.company} className="relative md:pl-20">
            <div className="hidden md:flex absolute left-0 top-1 w-12 h-12 rounded-full items-center justify-center z-10 bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg shadow-teal-500/30">
              <span className="text-white text-lg font-bold">{experience.company.charAt(0)}</span>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{experience.role}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-teal-600 dark:text-teal-400 font-semibold text-sm">{experience.company}</span>
                    {experience.current && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                        {t("experience.current")}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-start sm:items-end text-sm text-gray-500 dark:text-gray-400 shrink-0">
                  <span className="font-medium">{experience.period}</span>
                  <span>{experience.location}</span>
                </div>
              </div>
              <ul className="space-y-2">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
