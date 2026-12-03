import { useState } from 'react';
import { Icon } from './Icon';
import { TaskCard } from './TaskCard';

export function KanbanColumn({
  column,
  tasks,
  draggingId,
  draggingTask,
  onToggleDone,
  onTogglePin,
  onChangeStatus,
  onEdit,
  onDelete,
  onAddInColumn,
  onDragStart,
  onDragEnd,
  onDropTask,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onDropTask(taskId, column.key);
    }
    onDragEnd?.();
  };

  const showFloatingPreview =
    isDragOver && draggingTask && draggingTask.status !== column.key;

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
        {tasks.length === 0 && !showFloatingPreview ? (
          <div className="empty-state">No tasks in {column.name}</div>
        ) : (
          tasks.map((task, index) => {
            if (task.id === draggingId) {
              return <div key={task.id} className="ghost" />;
            }

            const shouldFloat =
              task.pinned || column.key === 'done';

            if (shouldFloat) {
              const tiltClass =
                index % 2 === 0 ? 'pinned-float-right' : 'pinned-float-left';
              return (
                <div key={task.id} className="pend">
                  <div className="ghost" />
                  <TaskCard
                    task={task}
                    className={`pinned-float ${tiltClass}`}
                    onToggleDone={onToggleDone}
                    onTogglePin={onTogglePin}
                    onChangeStatus={onChangeStatus}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                  />
                </div>
              );
            }

            return (
              <TaskCard
                key={task.id}
                task={task}
                onToggleDone={onToggleDone}
                onTogglePin={onTogglePin}
                onChangeStatus={onChangeStatus}
                onEdit={onEdit}
                onDelete={onDelete}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
            );
          })
        )}

        {showFloatingPreview && (
          <div className="pend">
            <div className="ghost" />
            <TaskCard task={draggingTask} className="float" />
          </div>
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
