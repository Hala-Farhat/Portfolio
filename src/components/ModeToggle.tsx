import { useViewMode } from '../hooks/useViewMode';

export function ModeToggle() {
  const { mode, setMode } = useViewMode();

  return (
    <div className="mode-switch-wrap">
      <span className="mode-switch__label">View</span>
      <div className="mode-switch" role="group" aria-label="Portfolio view mode">
        <button
          type="button"
          className={`mode-switch__btn ${mode === 'book' ? 'mode-switch__btn--active' : ''}`}
          onClick={() => setMode('book')}
          aria-pressed={mode === 'book'}
        >
          <span aria-hidden>📖</span>
          Book
        </button>
        <button
          type="button"
          className={`mode-switch__btn ${mode === 'scroll' ? 'mode-switch__btn--active' : ''}`}
          onClick={() => setMode('scroll')}
          aria-pressed={mode === 'scroll'}
        >
          <span aria-hidden>📜</span>
          Scroll
        </button>
      </div>
    </div>
  );
}
