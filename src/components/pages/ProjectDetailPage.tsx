import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../../data/portfolio';
import { DEFAULT_PROJECT_IMAGE } from '../../data/portfolio';
import { DesignerMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';

interface ProjectDetailPageProps {
  project: Project;
  index: number;
  inBook?: boolean;
}

export function ProjectDetailPage({ project, index, inBook }: ProjectDetailPageProps) {
  const enter = inBook
    ? { initial: false as const }
    : {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        transition: { delay: 0.1 },
      };

  const fade = inBook
    ? { initial: false as const }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
      };

  return (
    <div className="page page--project-detail">
      <BookPageInner inBook={inBook}>
        <div className="project-detail">
          <div className="project-detail__header">
            <span className="project-detail__badge handwritten">Project {index + 1}</span>
            <DesignerMascot />
          </div>

          <motion.div className="project-detail__mockup-wrap" {...enter}>
            <img
              src={project.previewImage}
              alt={`${project.name} UI mockup`}
              className="project-detail__mockup"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 720px"
              onError={(e) => {
                const img = e.currentTarget;
                const fallback = DEFAULT_PROJECT_IMAGE;
                if (img.dataset.fallbackApplied === 'true') return;
                img.dataset.fallbackApplied = 'true';
                img.onerror = null;
                img.src = fallback;
              }}
            />
            <div className="project-detail__mockup-shadow" aria-hidden />
          </motion.div>

          <motion.h3
            className="project-detail__name handwritten"
            {...(inBook
              ? { initial: false as const }
              : {
                  initial: { opacity: 0, x: -10 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.15 },
                })}
          >
            {project.name}
          </motion.h3>

          <motion.p className="project-detail__desc" {...fade}>
            {project.description}
          </motion.p>

          <div className="project-detail__tech">
            {(project.techStack ?? []).map((t, i) =>
              inBook ? (
                <span
                  key={t}
                  className="tech-tag"
                  style={{ '--rotation': `${(i % 3 - 1) * 3}deg` } as CSSProperties}
                >
                  {t}
                </span>
              ) : (
                <motion.span
                  key={t}
                  className="tech-tag"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  style={{ '--rotation': `${(i % 3 - 1) * 3}deg` } as CSSProperties}
                >
                  {t}
                </motion.span>
              ),
            )}
          </div>

          <div className="project-detail__links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sketch btn--small"
              >
                GitHub ↗
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sketch btn--small btn--live"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </BookPageInner>
    </div>
  );
}
