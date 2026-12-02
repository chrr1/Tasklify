import { useState } from 'react';
import { Icon } from './Icon';
import { TaskCard } from './TaskCard';

export function KanbanColumn({
  column,
  tasks,
  onToggleDone,
  onChangeStatus,
  onEdit,
  onDelete,
  onAddInColumn,
  onDragStart,
  onDropTask,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onDropTask(taskId, column.key);
    }
  };

  return (
    <div>
      <div className="ch">
        <span
          className="pill"
          style={{ background: column.bg, color: column.fg }}
        >
          <Icon name={column.pillIcon} size={13} strokeWidth={2} />
          {column.name}
          <em>{tasks.length}</em>
        </span>
        <span className="sp" />
      </div>

      <div
        className={`col${isDragOver ? ' drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks in {column.name}</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleDone={onToggleDone}
              onChangeStatus={onChangeStatus}
              onEdit={onEdit}
              onDelete={onDelete}
              onDragStart={onDragStart}
            />
          ))
        )}

        <button
          type="button"
          className="np"
          onClick={() => onAddInColumn(column.key)}
        >
          <Icon name="plus" size={13} />
          Add Task
        </button>
      </div>
    </div>
  );
}
