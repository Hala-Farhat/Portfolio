import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title="Toggle theme"
    >
      <span className="theme-toggle__icon">{theme === 'light' ? '🌙' : '☀️'}</span>
      <span className="theme-toggle__label">{theme === 'light' ? 'Night' : 'Day'}</span>
    </button>
  );
}
