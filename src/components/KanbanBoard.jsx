import { KANBAN_COLUMNS } from '../data/todoData';
import { KanbanColumn } from './KanbanColumn';

export function KanbanBoard({
  tasks,
  onToggleDone,
  onChangeStatus,
  onEdit,
  onDelete,
  onAddInColumn,
}) {
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="cols">
      {KANBAN_COLUMNS.map((column) => (
        <KanbanColumn
          key={column.key}
          column={column}
          tasks={tasks.filter((t) => t.status === column.key)}
          onToggleDone={onToggleDone}
          onChangeStatus={onChangeStatus}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddInColumn={onAddInColumn}
          onDragStart={handleDragStart}
          onDropTask={onChangeStatus}
        />
      ))}
    </div>
  );
}
