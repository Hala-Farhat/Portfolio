import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';

export type ViewMode = 'book' | 'scroll';

const STORAGE_KEY = 'hala-view-mode';

interface ViewModeContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

function readStoredMode(): ViewMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'scroll' ? 'scroll' : 'book';
  } catch {
    return 'book';
  }
}

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>(readStoredMode);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-view-mode', mode);
  }, [mode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors (private browsing, quota, etc.)
    }
  }, [mode]);

  const toggleMode = () => setMode((m) => (m === 'book' ? 'scroll' : 'book'));

  return (
    <ViewModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  const ctx = useContext(ViewModeContext);
  if (!ctx) throw new Error('useViewMode must be used within ViewModeProvider');
  return ctx;
}
