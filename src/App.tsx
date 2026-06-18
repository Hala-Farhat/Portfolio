import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Book } from './components/Book';
import { ScrollPortfolio } from './components/ScrollPortfolio';
import { ThemeToggle } from './components/ThemeToggle';
import { ModeToggle } from './components/ModeToggle';
import { TableOfContents } from './components/TableOfContents';
import { ThemeProvider } from './hooks/useTheme';
import { ViewModeProvider, useViewMode } from './hooks/useViewMode';
import { loadProjects } from './data/parseWebLinks';
import type { Project } from './data/portfolio';
import { defaultProjects } from './data/portfolio';

function AppContent() {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [projectsReady, setProjectsReady] = useState(false);
  const { mode } = useViewMode();
  const projectKey = projects.map((p) => p.id).join('|');

  useEffect(() => {
    let active = true;
    loadProjects().then((loaded) => {
      if (!active) return;
      setProjects(loaded);
      setProjectsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__left">
          <span className="app-header__brand handwritten">Hala Farhat</span>
        </div>
        <div className="app-header__actions">
          {mode === 'scroll' && <TableOfContents projectCount={projects.length} />}
          <ModeToggle />
          <ThemeToggle />
        </div>
      </header>

      <main className="app-main">
        <AnimatePresence mode="wait">
          {mode === 'book' ? (
            <motion.div
              key="book"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="app-main__book"
            >
              {projectsReady ? (
                <Book key={projectKey} projects={projects} />
              ) : (
                <p className="book-hint handwritten">Opening portfolio book…</p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="scroll"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.35 }}
              className="app-main__scroll"
            >
              <ScrollPortfolio projects={projects} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="app-footer handwritten">
        Made with ♥ by Hala Farhat · {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ViewModeProvider>
        <AppContent />
      </ViewModeProvider>
    </ThemeProvider>
  );
}
