import { Icon } from './Icon';
import {
  CATEGORY_STYLES,
  PRIORITY_MAP,
  formatDueDate,
} from '../data/todoData';

export function TaskCard({
  task,
  className = '',
  onToggleDone,
  onTogglePin,
  onChangeStatus,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}) {
  const isDone = task.status === 'done';
  const catStyle = CATEGORY_STYLES[task.category] || CATEGORY_STYLES.Daily;
  const priorityStyle = PRIORITY_MAP[task.priority] || PRIORITY_MAP.med;

  return (
    <div
      className={`tk${isDone ? ' is-done' : ''}${className ? ` ${className}` : ''}`}
      draggable
      onDragStart={(e) => onDragStart?.(e, task.id)}
      onDragEnd={() => onDragEnd?.()}
    >
      <div className="t1">
        <button
          type="button"
          className={`chk-btn${isDone ? ' checked' : ''}`}
          onClick={() => onToggleDone(task.id)}
          aria-label={isDone ? 'Mark as incomplete' : 'Mark as done'}
        >
          {isDone && <Icon name="check" size={11} strokeWidth={2.6} />}
        </button>

        <span className={`cat-tag ${catStyle.className}`}>
          {catStyle.label}
        </span>

        <span className={`tag ${priorityStyle.className}`}>
          <Icon name="flag" size={10} />
          {priorityStyle.label}
        </span>

        <div className="t1-actions">
          {onTogglePin && (
            <button
              type="button"
              className={`icon-act${task.pinned ? ' pinned' : ''}`}
              onClick={() => onTogglePin(task.id)}
              aria-label={task.pinned ? 'Unpin task' : 'Pin task'}
              title={task.pinned ? 'Lepas pin' : 'Pin kartu (tampil miring)'}
            >
              <Icon name="pin" size={12} />
            </button>
          )}
          <button
            type="button"
            className="icon-act"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit"
          >
            <Icon name="edit" size={12} />
          </button>
          <button
            type="button"
            className="icon-act del"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete"
          >
            <Icon name="trash" size={12} />
          </button>
        </div>
      </div>

      <h4>{task.title}</h4>
      {task.notes && <p>{task.notes}</p>}

      <div className="tk-foot">
        {task.dueDate ? (
          <span className="due">
            <Icon name="cal" size={11} />
            <strong>{formatDueDate(task.dueDate)}</strong>
          </span>
        ) : (
          <span />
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
      </div>
    </div>
  );
}
