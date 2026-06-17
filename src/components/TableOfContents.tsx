import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { bookSections } from '../data/portfolio';
import { useViewMode } from '../hooks/useViewMode';
import {
  EXPERIENCE_PAGE_COUNT,
  getContactStartIndex,
  getExperienceStartIndex,
  getPageIndexForSection,
  getProjectsStartIndex,
} from '../data/bookLayout';

interface TableOfContentsProps {
  currentPage?: number;
  onNavigate: (pageIndex: number) => void;
  projectCount: number;
}

function getScrollTarget(sectionId: string): string {
  if (sectionId === 'projects') return 'section-projects';
  if (sectionId === 'home') return 'section-cover';
  return `section-${sectionId}`;
}

export function TableOfContents({ currentPage = 0, onNavigate, projectCount }: TableOfContentsProps) {
  const [open, setOpen] = useState(false);
  const { mode } = useViewMode();

  const handleClick = (sectionId: string) => {
    if (mode === 'book') {
      onNavigate(getPageIndexForSection(sectionId, projectCount));
    } else {
      const el = document.getElementById(getScrollTarget(sectionId));
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setOpen(false);
  };

  const isActive = (sectionId: string) => {
    if (mode === 'scroll') return false;
    const projectsStart = getProjectsStartIndex();
    const experienceStart = getExperienceStartIndex(projectCount);
    const contactStart = getContactStartIndex(projectCount);

    if (sectionId === 'projects') {
      return currentPage >= projectsStart && currentPage < experienceStart;
    }
    if (sectionId === 'about') {
      return currentPage === 1 || currentPage === 2;
    }
    if (sectionId === 'skills') {
      return currentPage === 3 || currentPage === 4;
    }
    if (sectionId === 'experience') {
      return (
        currentPage >= experienceStart &&
        currentPage < experienceStart + EXPERIENCE_PAGE_COUNT
      );
    }
    if (sectionId === 'contact') {
      return currentPage === contactStart || currentPage === contactStart + 1;
    }
    return currentPage === getPageIndexForSection(sectionId, projectCount);
  };

  return (
    <div className="toc">
      <button
        type="button"
        className="toc__trigger btn btn--nav"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Table of contents"
      >
        📑 Contents
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="toc__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="toc__panel"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              aria-label="Table of contents"
            >
              <p className="toc__heading handwritten">Jump to page</p>
              <ul className="toc__list">
                {bookSections.map((section, i) => (
                  <motion.li
                    key={section.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <button
                      type="button"
                      className={`toc__item ${isActive(section.id) ? 'toc__item--active' : ''}`}
                      onClick={() => handleClick(section.id)}
                    >
                      <span className="toc__emoji">{section.emoji}</span>
                      <span>{section.label}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
