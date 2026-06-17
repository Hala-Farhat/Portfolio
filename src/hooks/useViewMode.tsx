import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';

export type ViewMode = 'book' | 'scroll';

interface ViewModeContextValue {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  toggleMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>('book');

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-view-mode', mode);
  }, [mode]);

  useEffect(() => {
    if (mode === 'scroll') {
      localStorage.setItem('hala-view-mode', 'scroll');
      return;
    }
    localStorage.removeItem('hala-view-mode');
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
