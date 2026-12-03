import { useState } from 'react';
import { KANBAN_COLUMNS } from '../data/todoData';
import { KanbanColumn } from './KanbanColumn';

export function KanbanBoard({
  tasks,
  onToggleDone,
  onTogglePin,
  onChangeStatus,
  onEdit,
  onDelete,
  onAddInColumn,
}) {
  const [draggingId, setDraggingId] = useState(null);

  const handleDragStart = (e, taskId) => {
    setDraggingId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggingId(null);
  };

  const draggingTask = tasks.find((t) => t.id === draggingId) || null;

  return (
    <div className="cols">
      {KANBAN_COLUMNS.map((column) => (
        <KanbanColumn
          key={column.key}
          column={column}
          tasks={tasks.filter((t) => t.status === column.key)}
          draggingId={draggingId}
          draggingTask={draggingTask}
          onToggleDone={onToggleDone}
          onTogglePin={onTogglePin}
          onChangeStatus={onChangeStatus}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddInColumn={onAddInColumn}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDropTask={onChangeStatus}
        />
      ))}
    </div>
  );
}
