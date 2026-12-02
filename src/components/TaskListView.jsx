import { Icon } from './Icon';
import {
  CATEGORY_STYLES,
  PRIORITY_MAP,
  formatDueDate,
} from '../data/todoData';

export function TaskListView({
  tasks,
  onToggleDone,
  onChangeStatus,
  onEdit,
  onDelete,
  onOpenCreate,
}) {
  return (
    <div className="list-wrap">
      {tasks.length === 0 ? (
        <div className="empty-state">
          No tasks match the current filter. Click "New Task" to add one.
        </div>
      ) : (
        tasks.map((task) => {
          const isDone = task.status === 'done';
          const catStyle =
            CATEGORY_STYLES[task.category] || CATEGORY_STYLES.Daily;
          const priorityStyle = PRIORITY_MAP[task.priority] || PRIORITY_MAP.med;

          return (
            <div
              key={task.id}
              className={`list-row${isDone ? ' is-done' : ''}`}
            >
              <button
                type="button"
                className={`chk-btn${isDone ? ' checked' : ''}`}
                onClick={() => onToggleDone(task.id)}
                aria-label={isDone ? 'Mark as incomplete' : 'Mark as done'}
              >
                {isDone && <Icon name="check" size={11} strokeWidth={2.6} />}
              </button>

              <div className="list-main">
                <div className="list-title">{task.title}</div>
                {task.notes && <div className="list-notes">{task.notes}</div>}
              </div>

              <div className="list-meta">
                <span className={`cat-tag ${catStyle.className}`}>
                  {catStyle.label}
                </span>

                <span className={`tag ${priorityStyle.className}`}>
                  <Icon name="flag" size={10} />
                  {priorityStyle.label}
                </span>

                {task.dueDate && (
                  <span className="due">
                    <Icon name="cal" size={11} />
                    <strong>{formatDueDate(task.dueDate)}</strong>
                  </span>
                )}

                <select
                  className="status-select"
                  value={task.status}
                  onChange={(e) => onChangeStatus(task.id, e.target.value)}
                  aria-label="Change task status"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>

                <div className="t1-actions">
                  <button
                    type="button"
                    className="icon-act"
                    onClick={() => onEdit(task)}
                    aria-label="Edit task"
                  >
                    <Icon name="edit" size={13} />
                  </button>
                  <button
                    type="button"
                    className="icon-act del"
                    onClick={() => onDelete(task.id)}
                    aria-label="Delete task"
                  >
                    <Icon name="trash" size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}

      <button type="button" className="np" onClick={onOpenCreate}>
        <Icon name="plus" size={13} />
        Add Task
      </button>
    </div>
  );
}
