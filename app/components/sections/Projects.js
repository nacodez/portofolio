import { projectsData } from "../../data/constants";
import { t } from "../../i18n";
import ProjectCard from "../common/ProjectCard";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

export default function Projects() {
  const cards = projectsData.map((project) => <ProjectCard key={project.id} {...project} />);
  return (
    <Section id="portfolio" className="pt-8">
      <SectionHeader title={t("portfolio.title")} subtitle={t("portfolio.subtitle")} />
      <div className="py-10">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 mb-10 justify-center">
          {cards.slice(0, 3)}
        </div>
        <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">{cards.slice(3)}</div>
      </div>
    </Section>
  );
}
