import type { Project } from '../data/portfolio';
import { CoverPage } from './pages/CoverPage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';

interface ScrollPortfolioProps {
  projects: Project[];
}

export function ScrollPortfolio({ projects }: ScrollPortfolioProps) {
  return (
    <div className="scroll-portfolio">
      <section id="section-cover" className="scroll-section scroll-section--cover">
        <CoverPage />
      </section>
      <section id="section-about" className="scroll-section">
        <AboutPage part={1} />
      </section>
      <section id="section-about-2" className="scroll-section">
        <AboutPage part={2} />
      </section>
      <section id="section-skills" className="scroll-section">
        <SkillsPage part={1} />
      </section>
      <section id="section-skills-2" className="scroll-section">
        <SkillsPage part={2} />
      </section>
      <section id="section-projects" className="scroll-section scroll-section--projects">
        <div className="scroll-projects-header">
          <h2 className="page__title">Projects</h2>
          <p className="handwritten scroll-projects-subtitle">Real products I&apos;ve shipped 🚀</p>
        </div>
        <div className="scroll-projects-grid">
          {projects.map((project, i) => (
            <div key={project.id} id={`project-${project.id}`} className="scroll-project-wrap">
              <ProjectDetailPage project={project} index={i} />
            </div>
          ))}
        </div>
      </section>
      <section id="section-experience" className="scroll-section">
        <ExperiencePage part={1} />
      </section>
      <section id="section-experience-2" className="scroll-section">
        <ExperiencePage part={2} />
      </section>
      <section id="section-experience-3" className="scroll-section">
        <ExperiencePage part={3} />
      </section>
      <section id="section-contact" className="scroll-section">
        <ContactPage part={1} />
      </section>
      <section id="section-contact-2" className="scroll-section">
        <ContactPage part={2} />
      </section>
    </div>
  );
}
