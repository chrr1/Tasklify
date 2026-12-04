import { Icon } from './Icon';

export function Topbar({
  activeNav,
  theme,
  onToggleTheme,
  doneCount,
  totalCount,
  onOpenCreate,
  onSignOut,
  canInstall,
  onInstallApp,
}) {
  const isDark = theme === 'dark';
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <header className="top">
      <span className="crumb">
        Tasklify / <b>{activeNav}</b>
      </span>
      <span className="sp" />

      <div className="progress-pill" title="Progres penyelesaian tugas">
        <strong>
          {doneCount}/{totalCount}
        </strong>
        <span>Selesai</span>
        <span className="progress-track">
          <span className="progress-fill" style={{ width: `${pct}%` }} />
        </span>
      </div>

      {canInstall && (
        <button
          type="button"
          className="ib"
          onClick={onInstallApp}
          aria-label="Install Aplikasi"
          title="Install ke Homescreen"
        >
          <Icon name="download" size={15} />
        </button>
      )}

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
        Buat Tugas
      </button>

      <button
        type="button"
        className="ib"
        onClick={onSignOut}
        aria-label="Keluar"
        title="Keluar"
      >
        <Icon name="logout" size={15} />
      </button>
    </header>
  );
}
