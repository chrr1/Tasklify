import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, TODAY_ISO } from './data/todoData';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import {
  createTaskInDb,
  deleteTaskInDb,
  fetchTasks,
  getInitialSession,
  saveLocalTasks,
  signOutUser,
  updateTaskInDb,
} from './lib/taskService';
import { AuthPage } from './components/AuthPage';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { StatsGrid } from './components/StatsGrid';
import { ViewToolbar } from './components/ViewToolbar';
import { KanbanBoard } from './components/KanbanBoard';
import { TaskListView } from './components/TaskListView';
import { CalendarView } from './components/CalendarView';
import { TaskModal } from './components/TaskModal';

const PRIORITY_RANK = { urgent: 0, med: 1, low: 2 };

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

export default function App() {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [tasks, setTasks] = useState([]);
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
  const [dbError, setDbError] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const handleInstalled = () => setInstallPrompt(null);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;

    getInitialSession().then((initialUser) => {
      if (!active) return;
      setUser(initialUser);
      setAuthReady(true);
    });

    if (isSupabaseConfigured) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });
      return () => {
        active = false;
        data.subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }
    let active = true;
    setDbError('');
    fetchTasks(user.id)
      .then((loaded) => {
        if (active) setTasks(loaded);
      })
      .catch((err) => {
        if (active) setDbError(err?.message || 'Gagal memuat tugas dari database.');
      });
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (user && (!isSupabaseConfigured || user.id === 'demo-user')) {
      saveLocalTasks(tasks);
    }
  }, [tasks, user]);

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

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setUser(null);
  };

  const handleToggleDone = async (taskId) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const prevStatus = target.status;
    const nextStatus = prevStatus === 'done' ? 'todo' : 'done';
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );
    try {
      await updateTaskInDb(taskId, { status: nextStatus }, user?.id);
    } catch (err) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: prevStatus } : t))
      );
      setDbError(err?.message || 'Gagal memperbarui status tugas.');
    }
  };

  const handleTogglePin = async (taskId) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const prevPinned = Boolean(target.pinned);
    const nextPinned = !prevPinned;
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, pinned: nextPinned } : t))
    );
    try {
      await updateTaskInDb(taskId, { pinned: nextPinned }, user?.id);
    } catch (err) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, pinned: prevPinned } : t))
      );
      setDbError(err?.message || 'Gagal menyematkan tugas.');
    }
  };

  const handleChangeStatus = async (taskId, newStatus) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const prevStatus = target.status;
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    try {
      await updateTaskInDb(taskId, { status: newStatus }, user?.id);
    } catch (err) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: prevStatus } : t))
      );
      setDbError(err?.message || 'Gagal mengubah status tugas.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    try {
      await deleteTaskInDb(taskId, user?.id);
    } catch (err) {
      setTasks(prevTasks);
      setDbError(err?.message || 'Gagal menghapus tugas.');
    }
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

  const handleSaveTask = async (taskData) => {
    setDbError('');
    if (taskData.id) {
      const prevTasks = tasks;
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t))
      );
      try {
        await updateTaskInDb(taskData.id, taskData, user?.id);
      } catch (err) {
        setTasks(prevTasks);
        setDbError(err?.message || 'Gagal memperbarui tugas.');
        throw err;
      }
    } else {
      const created = await createTaskInDb(taskData, user?.id);
      setTasks((prev) => [created, ...prev]);
    }
  };

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (activeNav === 'Today' && task.dueDate !== TODAY_ISO) return false;
        if (
          activeNav === 'Upcoming' &&
          (!task.dueDate || task.dueDate <= TODAY_ISO)
        ) {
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

  if (!authReady) return null;

  if (!user) {
    return (
      <AuthPage
        theme={theme}
        onToggleTheme={toggleTheme}
        onAuthSuccess={setUser}
      />
    );
  }

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const displayName =
    user.user_metadata?.full_name?.split(' ')[0] ||
    user.email?.split('@')[0] ||
    'David';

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
          onSignOut={handleSignOut}
          canInstall={Boolean(installPrompt)}
          onInstallApp={handleInstallApp}
        />

        <main className="body">
          <h1>
            {getTimeGreeting()}, {displayName}!
          </h1>
          <div className="sub">
            Kelola rutinitas harian, deadline kampus, dan pekerjaanmu dalam satu
            tempat.
          </div>

          {dbError && (
            <div className="db-error-bar">
              <span>{dbError}</span>
              <button
                type="button"
                className="icon-act"
                onClick={() => setDbError('')}
                aria-label="Tutup error"
              >
                ×
              </button>
            </div>
          )}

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
        defaultCategory={
          CATEGORIES.includes(categoryFilter) ? categoryFilter : 'Daily'
        }
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
      />
    </div>
  );
}
