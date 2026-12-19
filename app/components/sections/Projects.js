import { projectsData } from "../../data/constants";
import { t } from "../../i18n";
import ProjectCard from "../common/ProjectCard";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

export default function Projects() {
  return (
    <Section id="portfolio" className="pt-8">
      <SectionHeader title={t("portfolio.title")} subtitle={t("portfolio.subtitle")} />
      <div className="grid gap-10 py-10 md:grid-cols-2 xl:grid-cols-3">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </Section>
  );
}
