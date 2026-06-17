/** Book page indices — continuation pages keep each spread scroll-free. */

export const EXPERIENCE_PAGE_COUNT = 3;
export const STATIC_BOOK_PAGES_BEFORE_PROJECTS = 5; // cover, about×2, skills×2

export function getProjectsStartIndex() {
  return STATIC_BOOK_PAGES_BEFORE_PROJECTS;
}

export function getExperienceStartIndex(projectCount: number) {
  return getProjectsStartIndex() + projectCount;
}

export function getContactStartIndex(projectCount: number) {
  return getExperienceStartIndex(projectCount) + EXPERIENCE_PAGE_COUNT;
}

export function getTotalBookPages(projectCount: number) {
  return getContactStartIndex(projectCount) + 2;
}

export function getPageIndexForSection(sectionId: string, projectCount: number): number {
  const projectsStart = getProjectsStartIndex();
  const experienceStart = getExperienceStartIndex(projectCount);
  const contactStart = getContactStartIndex(projectCount);

  const map: Record<string, number> = {
    cover: 0,
    home: 0,
    about: 1,
    skills: 3,
    projects: projectsStart,
    experience: experienceStart,
    contact: contactStart,
  };

  return map[sectionId] ?? 0;
}
