import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Avatar } from './Avatar';
import {
  VIEW_NAV_ITEMS,
  CATEGORY_NAV_ITEMS,
  TODAY_ISO,
} from '../data/todoData';

const CATEGORY_ACCENTS = {
  Daily: { className: 'cat-daily', color: '#d97706' },
  Campus: { className: 'cat-campus', color: '#7c3aed' },
  Work: { className: 'cat-work', color: '#2563eb' },
};

function NavItem({ label, icon, count, isActive, isCollapsed, onClick }) {
  const accent = CATEGORY_ACCENTS[label];

  return (
    <button
      type="button"
      className={`nav${isActive ? ' on' : ''}`}
      style={accent ? { '--nav-accent': accent.color } : undefined}
      onClick={() => onClick(label)}
      title={isCollapsed ? label : undefined}
    >
      <span className={`nav-ico${accent ? ` ${accent.className}` : ''}`}>
        <Icon name={icon} size={15} />
      </span>
      {!isCollapsed && (
        <>
          <span>{label}</span>
          {typeof count === 'number' && <span className="nav-count">{count}</span>}
        </>
      )}
    </button>
  );
}

export function Sidebar({
  activeNav,
  onSelectNav,
  searchQuery,
  onSearchChange,
  tasks,
  isCollapsed,
  onToggleCollapse,
}) {
  const searchInputRef = useRef(null);
  const [focusOpen, setFocusOpen] = useState(true);
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        if (isCollapsed) {
          onToggleCollapse();
        }
        setTimeout(() => searchInputRef.current?.focus(), 60);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCollapsed, onToggleCollapse]);

  const viewCounts = {
    Today: tasks.filter(
      (t) => t.status !== 'done' && t.dueDate === TODAY_ISO
    ).length,
    Upcoming: tasks.filter(
      (t) => t.status !== 'done' && t.dueDate > TODAY_ISO
    ).length,
    'All Tasks': tasks.filter((t) => t.status !== 'done').length,
  };

  const categoryCount = (category) =>
    tasks.filter((t) => t.category === category && t.status !== 'done').length;

  const todayTasks = tasks.filter((t) => t.dueDate === TODAY_ISO);
  const todayDone = todayTasks.filter((t) => t.status === 'done').length;
  const todayPct =
    todayTasks.length > 0
      ? Math.round((todayDone / todayTasks.length) * 100)
      : 100;
  const ringCircumference = 2 * Math.PI * 13;
  const ringOffset = ringCircumference * (1 - todayPct / 100);

  return (
    <aside className={`side${isCollapsed ? ' collapsed' : ''}`}>
      <div className="ws">
        <span className="logo">
          <Icon name="atom" size={18} color="#fff" strokeWidth={1.6} />
        </span>
        {!isCollapsed && (
          <div className="ws-info">
            <b>
              Tasklify <span className="pro">Personal</span>
            </b>
            <small>Daily · Campus · Work</small>
          </div>
        )}
        <button
          type="button"
          className="side-toggle"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name="panelLeft" size={15} />
        </button>
      </div>

      <div
        className="search"
        onClick={() => {
          if (isCollapsed) {
            onToggleCollapse();
            setTimeout(() => searchInputRef.current?.focus(), 60);
          }
        }}
        title={isCollapsed ? 'Search tasks (/)' : undefined}
      >
        <Icon name="sea" size={14} />
        {!isCollapsed && (
          <>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tasks..."
              aria-label="Search tasks"
            />
            {searchQuery ? (
              <button
                type="button"
                className="icon-act"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <Icon name="close" size={12} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </>
        )}
      </div>

      {!isCollapsed && (
        <button
          type="button"
          className="grp"
          onClick={() => setFocusOpen((prev) => !prev)}
        >
          <span>Focus</span>
          <span className={`grp-chev${focusOpen ? '' : ' closed'}`}>
            <Icon name="chd" size={12} />
          </span>
        </button>
      )}
      {(isCollapsed || focusOpen) && (
        <div className="nav-group-list">
          {VIEW_NAV_ITEMS.map((item) => (
            <NavItem
              key={item.label}
              {...item}
              count={viewCounts[item.label]}
              isActive={activeNav === item.label}
              isCollapsed={isCollapsed}
              onClick={onSelectNav}
            />
          ))}
        </div>
      )}

      {!isCollapsed && (
        <button
          type="button"
          className="grp grp-tools"
          onClick={() => setCategoriesOpen((prev) => !prev)}
        >
          <span>Categories</span>
          <span className={`grp-chev${categoriesOpen ? '' : ' closed'}`}>
            <Icon name="chd" size={12} />
          </span>
        </button>
      )}
      {(isCollapsed || categoriesOpen) && (
        <div className="nav-group-list">
          {CATEGORY_NAV_ITEMS.map((item) => (
            <NavItem
              key={item.label}
              {...item}
              count={categoryCount(item.label)}
              isActive={activeNav === item.label}
              isCollapsed={isCollapsed}
              onClick={onSelectNav}
            />
          ))}
        </div>
      )}

      <div className="sp" />

      {!isCollapsed && (
        <div className="side-widget">
          <div className="side-ring">
            <svg width="34" height="34" viewBox="0 0 34 34">
              <circle
                className="side-ring-track"
                cx="17"
                cy="17"
                r="13"
                fill="none"
                strokeWidth="3"
              />
              <circle
                className="side-ring-fill"
                cx="17"
                cy="17"
                r="13"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <span>{todayPct}%</span>
          </div>
          <div className="side-widget-text">
            <b>Today&apos;s Focus</b>
            <small>
              {todayDone} of {todayTasks.length} tasks done
            </small>
          </div>
        </div>
      )}

      <div className="user" title={isCollapsed ? 'David Johnson' : undefined}>
        <Avatar index={0} square />
        {!isCollapsed && (
          <div className="user-info">
            <b>David Johnson</b>
            <small>Student & Developer</small>
          </div>
        )}
      </div>
    </aside>
  );
}
