import { YEARS_EXPERIENCE, experienceData } from "../../data/constants";
import { t } from "../../i18n";
import ExperienceTimeline from "../common/ExperienceTimeline";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

export default function Experience() {
  return (
    <Section id="experience" className="py-10">
      <SectionHeader
        title={t("experience.title")}
        subtitle={t("experience.subtitle", { years: YEARS_EXPERIENCE })}
        className="mb-10"
      />
      <div className="max-w-3xl mx-auto">
        <ExperienceTimeline experiences={experienceData} />
      </div>
    </Section>
  );
}
