import { Icon } from './Icon';
import { TODAY_ISO } from '../data/todoData';

export function StatsGrid({ tasks, onSelectNav }) {
  const todayPending = tasks.filter(
    (t) => t.status !== 'done' && t.dueDate === TODAY_ISO
  ).length;
  const campusAndWork = tasks.filter(
    (t) =>
      t.status !== 'done' && (t.category === 'Campus' || t.category === 'Work')
  ).length;
  const completedCount = tasks.filter((t) => t.status === 'done').length;
  const rate =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const stats = [
    {
      icon: 'sun',
      value: todayPending,
      label: 'Due Today',
      nav: 'Today',
    },
    {
      icon: 'lay',
      value: campusAndWork,
      label: 'Campus & Work',
      nav: 'Campus',
    },
    {
      icon: 'chk',
      value: completedCount,
      label: 'Completed',
      nav: 'All Tasks',
    },
    {
      icon: 'ok',
      value: `${rate}%`,
      label: 'Completion',
      nav: 'Overview',
    },
  ];

  return (
    <div className="stat-strip">
      {stats.map((stat) => (
        <button
          key={stat.label}
          type="button"
          className="stat-chip"
          onClick={() => onSelectNav(stat.nav)}
        >
          <span className="stat-chip-ico">
            <Icon name={stat.icon} size={13} />
          </span>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </button>
      ))}
    </div>
  );
}
