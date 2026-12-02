import { Icon } from './Icon';

export function Topbar({
  activeNav,
  theme,
  onToggleTheme,
  doneCount,
  totalCount,
  onOpenCreate,
}) {
  const isDark = theme === 'dark';
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <header className="top">
      <span className="crumb">
        Tasklify / <b>{activeNav}</b>
      </span>
      <span className="sp" />

      <div className="progress-pill" title="Overall task completion">
        <strong>
          {doneCount}/{totalCount}
        </strong>
        <span>Done</span>
        <span className="progress-track">
          <span className="progress-fill" style={{ width: `${pct}%` }} />
        </span>
      </div>

      <button
        type="button"
        className="ib"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light Mode' : 'Dark Mode'}
      >
        <Icon name={isDark ? 'sun' : 'moon'} size={15} />
      </button>

      <button type="button" className="pbtn" onClick={onOpenCreate}>
        <Icon name="plus" size={14} />
        Create Task
      </button>
    </header>
  );
}
