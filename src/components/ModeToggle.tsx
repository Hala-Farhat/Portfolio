import { useViewMode } from '../hooks/useViewMode';

export function ModeToggle() {
  const { mode, toggleMode } = useViewMode();
  const isBook = mode === 'book';

  return (
    <button
      type="button"
      className="mode-toggle"
      onClick={toggleMode}
      aria-label={isBook ? 'Switch to scroll mode' : 'Switch to book mode'}
      aria-pressed={isBook}
    >
      <span className="mode-toggle__icon" aria-hidden>
        {isBook ? '📖' : '📜'}
      </span>
      {isBook ? 'Book' : 'Scroll'}
    </button>
  );
}
