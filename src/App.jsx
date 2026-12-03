import { useEffect, useMemo, useState } from 'react';
import {
  CATEGORIES,
  INITIAL_TASKS,
  TODAY_ISO,
} from './data/todoData';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { StatsGrid } from './components/StatsGrid';
import { ViewToolbar } from './components/ViewToolbar';
import { KanbanBoard } from './components/KanbanBoard';
import { TaskListView } from './components/TaskListView';
import { CalendarView } from './components/CalendarView';
import { TaskModal } from './components/TaskModal';

const STORAGE_KEY = 'tasklify_personal_tasks_v1';
const PRIORITY_RANK = { urgent: 0, med: 1, low: 2 };

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

function loadInitialTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage errors and fall back to seed tasks
  }
  return INITIAL_TASKS;
}

export default function App() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const [activeNav, setActiveNav] = useState('Overview');
  const [activeTab, setActiveTab] = useState('Kanban');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dueDate');
  const [theme, setTheme] = useState('light');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('todo');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tasks]);

  const handleSelectNav = (nav) => {
    setActiveNav(nav);
    if (CATEGORIES.includes(nav)) {
      setCategoryFilter(nav);
    } else {
      setCategoryFilter('All');
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleToggleDone = (taskId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: t.status === 'done' ? 'todo' : 'done' }
          : t
      )
    );
  };

  const handleTogglePin = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, pinned: !t.pinned } : t))
    );
  };

  const handleChangeStatus = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const handleOpenCreate = (status = 'todo') => {
    setEditingTask(null);
    setDefaultStatus(typeof status === 'string' ? status : 'todo');
    setModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t))
      );
    } else {
      const newTask = {
        ...taskData,
        id: `task-${Date.now()}`,
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (activeNav === 'Today' && task.dueDate !== TODAY_ISO) return false;
        if (activeNav === 'Upcoming' && (!task.dueDate || task.dueDate <= TODAY_ISO)) {
          return false;
        }
        if (categoryFilter !== 'All' && task.category !== categoryFilter) {
          return false;
        }
        if (query) {
          const matchesTitle = task.title.toLowerCase().includes(query);
          const matchesNotes = (task.notes || '').toLowerCase().includes(query);
          const matchesCat = task.category.toLowerCase().includes(query);
          if (!matchesTitle && !matchesNotes && !matchesCat) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priority') {
          return (
            (PRIORITY_RANK[a.priority] ?? 9) - (PRIORITY_RANK[b.priority] ?? 9)
          );
        }
        return (a.dueDate || '9999-12-31').localeCompare(
          b.dueDate || '9999-12-31'
        );
      });
  }, [tasks, activeNav, categoryFilter, searchQuery, sortBy]);

  const doneCount = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className={`app${sidebarCollapsed ? ' side-collapsed' : ''}`}>
      <Sidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        tasks={tasks}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <section className="main">
        <Topbar
          activeNav={activeNav}
          theme={theme}
          onToggleTheme={toggleTheme}
          doneCount={doneCount}
          totalCount={tasks.length}
          onOpenCreate={() => handleOpenCreate('todo')}
        />

        <main className="body">
          <h1>{getTimeGreeting()}, David!</h1>
          <div className="sub">
            Kelola rutinitas harian, deadline kampus, dan pekerjaanmu dalam satu
            tempat.
          </div>

          <StatsGrid tasks={tasks} onSelectNav={handleSelectNav} />

          <ViewToolbar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            categoryFilter={categoryFilter}
            onCategoryFilter={setCategoryFilter}
            sortBy={sortBy}
            onToggleSort={() =>
              setSortBy((prev) =>
                prev === 'dueDate' ? 'priority' : 'dueDate'
              )
            }
            onOpenCreate={() => handleOpenCreate('todo')}
          />

          {activeTab === 'Kanban' && (
            <KanbanBoard
              tasks={filteredTasks}
              onToggleDone={handleToggleDone}
              onTogglePin={handleTogglePin}
              onChangeStatus={handleChangeStatus}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteTask}
              onAddInColumn={handleOpenCreate}
            />
          )}

          {activeTab === 'List' && (
            <TaskListView
              tasks={filteredTasks}
              onToggleDone={handleToggleDone}
              onChangeStatus={handleChangeStatus}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteTask}
              onOpenCreate={() => handleOpenCreate('todo')}
            />
          )}

          {activeTab === 'Calendar' && (
            <CalendarView
              tasks={filteredTasks}
              onToggleDone={handleToggleDone}
              onChangeStatus={handleChangeStatus}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteTask}
            />
          )}
        </main>
      </section>

      <TaskModal
        isOpen={modalOpen}
        initialTask={editingTask}
        defaultStatus={defaultStatus}
        defaultCategory={CATEGORIES.includes(categoryFilter) ? categoryFilter : 'Daily'}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
      />
    </div>
  );
}
