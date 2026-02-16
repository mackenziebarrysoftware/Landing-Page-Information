export default function ThemeToggle({ theme, onChange }) {
  const isDark = theme === 'midnight-ink';
  const nextTheme = isDark ? 'light-aurora' : 'midnight-ink';
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => onChange(nextTheme)}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true">{isDark ? '\u2600' : '\u263e'}</span>
    </button>
  );
}
