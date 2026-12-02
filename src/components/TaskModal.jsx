import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { CATEGORIES, TODAY_ISO } from '../data/todoData';

export function TaskModal({
  isOpen,
  initialTask,
  defaultStatus = 'todo',
  defaultCategory = 'Daily',
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [priority, setPriority] = useState('med');
  const [status, setStatus] = useState(defaultStatus);
  const [dueDate, setDueDate] = useState(TODAY_ISO);

  useEffect(() => {
    if (!isOpen) return;
    if (initialTask) {
      setTitle(initialTask.title || '');
      setNotes(initialTask.notes || '');
      setCategory(initialTask.category || 'Daily');
      setPriority(initialTask.priority || 'med');
      setStatus(initialTask.status || 'todo');
      setDueDate(initialTask.dueDate || TODAY_ISO);
    } else {
      setTitle('');
      setNotes('');
      setCategory(defaultCategory);
      setPriority('med');
      setStatus(defaultStatus);
      setDueDate(TODAY_ISO);
    }
  }, [isOpen, initialTask, defaultStatus, defaultCategory]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: initialTask?.id,
      title: title.trim(),
      notes: notes.trim(),
      category,
      priority,
      status,
      dueDate,
    });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-head">
          <h2>{initialTask ? 'Edit Task' : 'Create New Task'}</h2>
          <button
            type="button"
            className="icon-act"
            onClick={onClose}
            aria-label="Close modal"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Review Calculus Chapter 4"
              autoFocus
              required
            />
          </div>

          <div className="field">
            <label htmlFor="task-notes">Notes (optional)</label>
            <textarea
              id="task-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add details, links, or subtasks..."
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="task-cat">Category</label>
              <select
                id="task-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="urgent">Urgent</option>
                <option value="med">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="task-status">Status</label>
              <select
                id="task-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="task-due">Due Date</label>
              <input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="pbtn">
              {initialTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
