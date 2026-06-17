import { forwardRef, memo, type MutableRefObject } from 'react';
import type { Project } from '../data/portfolio';
import { CoverPage } from './pages/CoverPage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';

export interface BookActionHandlers {
  openCover: () => void;
}

interface BookPagesProps {
  projects: Project[];
  handlersRef: MutableRefObject<BookActionHandlers>;
}

function projectsKey(projects: Project[]) {
  return projects.map((p) => p.id).join('|');
}

export const BookPages = memo(
  forwardRef<HTMLDivElement, BookPagesProps>(function BookPages(
    { projects, handlersRef },
    ref,
  ) {
    return (
      <div ref={ref} className="book" id="portfolio-book">
        <div className="book-page" data-density="hard">
          <CoverPage inBook onOpen={() => handlersRef.current.openCover()} />
        </div>
        <div className="book-page">
          <AboutPage inBook part={1} />
        </div>
        <div className="book-page">
          <AboutPage inBook part={2} />
        </div>
        <div className="book-page">
          <SkillsPage inBook part={1} />
        </div>
        <div className="book-page">
          <SkillsPage inBook part={2} />
        </div>
        {projects.map((project, i) => (
          <div key={project.id} className="book-page">
            <ProjectDetailPage inBook project={project} index={i} />
          </div>
        ))}
        <div className="book-page">
          <ExperiencePage inBook part={1} />
        </div>
        <div className="book-page">
          <ExperiencePage inBook part={2} />
        </div>
        <div className="book-page">
          <ExperiencePage inBook part={3} />
        </div>
        <div className="book-page">
          <ContactPage inBook part={1} />
        </div>
        <div className="book-page" data-density="hard">
          <ContactPage inBook part={2} />
        </div>
      </div>
    );
  }),
  (prev, next) => projectsKey(prev.projects) === projectsKey(next.projects),
);
