import { skillGroups } from "../../data/constants";
import { t } from "../../i18n";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import SkillCard from "../common/SkillCard";

export default function Skills() {
  const cards = skillGroups.map(({ id, image, icon, items }) => (
    <SkillCard
      key={id}
      image={image}
      icon={icon}
      title={t(`skills.${id}.title`)}
      description={t(`skills.${id}.description`)}
      subtitle={t(`skills.${id}.subtitle`)}
      items={items}
    />
  ));
  return (
    <Section id="skills" className="py-10">
      <SectionHeader title={t("skills.title")} subtitle={t("skills.subtitle")} />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mb-6">{cards.slice(0, 3)}</div>
      <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">{cards.slice(3)}</div>
    </Section>
  );
}
