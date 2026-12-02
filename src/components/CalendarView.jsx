import { TODAY_ISO } from '../data/todoData';
import { TaskCard } from './TaskCard';

export function CalendarView({
  tasks,
  onToggleDone,
  onChangeStatus,
  onEdit,
  onDelete,
}) {
  const groups = [
    {
      title: 'Today',
      items: tasks.filter(
        (t) => t.status !== 'done' && t.dueDate === TODAY_ISO
      ),
    },
    {
      title: 'Upcoming',
      items: tasks.filter(
        (t) => t.status !== 'done' && (!t.dueDate || t.dueDate > TODAY_ISO)
      ),
    },
    {
      title: 'Overdue & Completed',
      items: tasks.filter(
        (t) => t.status === 'done' || (t.dueDate && t.dueDate < TODAY_ISO)
      ),
    },
  ];

  return (
    <div className="cal-grid">
      {groups.map((group) => (
        <div key={group.title} className="cal-group">
          <div className="cal-group-head">
            {group.title}
            <span>{group.items.length}</span>
          </div>
          {group.items.length === 0 ? (
            <div className="empty-state">Nothing here</div>
          ) : (
            group.items.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleDone={onToggleDone}
                onChangeStatus={onChangeStatus}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      ))}
    </div>
  );
}
