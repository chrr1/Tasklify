export const CATEGORIES = ['Daily', 'Campus', 'Work'];

export const CATEGORY_STYLES = {
  Daily: { className: 'cat-daily', label: 'Daily' },
  Campus: { className: 'cat-campus', label: 'Campus' },
  Work: { className: 'cat-work', label: 'Work' },
};

export const PRIORITY_MAP = {
  urgent: { className: 'urg', label: 'Urgent' },
  med: { className: 'med', label: 'Medium' },
  low: { className: 'low', label: 'Low' },
};

export const VIEW_NAV_ITEMS = [
  { label: 'Overview', icon: 'act' },
  { label: 'Today', icon: 'sun' },
  { label: 'Upcoming', icon: 'cal' },
  { label: 'All Tasks', icon: 'chk' },
];

export const CATEGORY_NAV_ITEMS = [
  { label: 'Daily', icon: 'sparkle' },
  { label: 'Campus', icon: 'lay' },
  { label: 'Work', icon: 'bag' },
];

export const VIEW_TABS = [
  { label: 'Kanban', icon: 'kan' },
  { label: 'List', icon: 'tl' },
  { label: 'Calendar', icon: 'cal' },
];

export const KANBAN_COLUMNS = [
  {
    key: 'todo',
    name: 'To Do',
    pillIcon: 'dashedCircle',
    bg: '#ebebea',
    fg: '#2a2a2a',
  },
  {
    key: 'in_progress',
    name: 'In Progress',
    pillIcon: 'pendingDot',
    bg: '#fce2e7',
    fg: '#d63653',
  },
  {
    key: 'done',
    name: 'Done',
    pillIcon: 'ok',
    bg: '#dcf5e4',
    fg: '#1a8443',
  },
];

export function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const TODAY_ISO = getTodayIso();

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Submit Web Programming Assignment',
    notes: 'Upload React project & documentation to campus portal',
    category: 'Campus',
    priority: 'urgent',
    status: 'todo',
    dueDate: '2026-12-02',
  },
  {
    id: 'task-2',
    title: 'Finish Client Landing Page UI',
    notes: 'Refine hero spacing and responsive mobile breakpoints',
    category: 'Work',
    priority: 'urgent',
    status: 'in_progress',
    dueDate: '2026-12-02',
  },
  {
    id: 'task-3',
    title: 'Morning Workout & Groceries',
    notes: '30 min run + restock coffee and fruits',
    category: 'Daily',
    priority: 'low',
    status: 'done',
    dueDate: '2026-12-02',
  },
  {
    id: 'task-4',
    title: 'Prepare Database Systems Quiz',
    notes: 'Review normalization (1NF - BCNF) and indexing notes',
    category: 'Campus',
    priority: 'med',
    status: 'todo',
    dueDate: '2026-12-04',
  },
  {
    id: 'task-5',
    title: 'Weekly Team Sync & Sprint Notes',
    notes: 'Update progress tracker and blockers before 10:00 AM',
    category: 'Work',
    priority: 'med',
    status: 'in_progress',
    dueDate: '2026-12-03',
  },
  {
    id: 'task-6',
    title: 'Clean Desk & Backup Laptop',
    notes: 'Organize cables and sync project folders to cloud',
    category: 'Daily',
    priority: 'low',
    status: 'todo',
    dueDate: '2026-12-05',
  },
  {
    id: 'task-7',
    title: 'Design System Token Audit',
    notes: 'Standardize light & dark mode CSS variables',
    category: 'Work',
    priority: 'low',
    status: 'done',
    dueDate: '2026-12-01',
  },
];

export function formatDueDate(isoDate) {
  if (!isoDate) return '';
  if (isoDate === TODAY_ISO) return 'Today';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
