import { Icon } from './Icon';
import { TODAY_ISO } from '../data/todoData';

export function AiBanner({ tasks }) {
  const todayPending = tasks.filter(
    (t) => t.status !== 'done' && t.dueDate === TODAY_ISO
  ).length;
  const urgentPending = tasks.filter(
    (t) => t.status !== 'done' && t.priority === 'urgent'
  ).length;

  return (
    <div className="banner">
      <span className="spark">
        <Icon name="sparkle" size={15} color="#fff" />
      </span>
      <span>
        <b>Daily Focus:</b>{' '}
        {todayPending > 0
          ? `You have ${todayPending} task${todayPending > 1 ? 's' : ''} due today and ${urgentPending} urgent item${urgentPending !== 1 ? 's' : ''} across Daily, Campus, and Work.`
          : 'All tasks for today are wrapped up! Check upcoming deadlines or add a new task.'}
      </span>
    </div>
  );
}
