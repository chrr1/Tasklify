export const DASHBOARD_NAV_ITEMS = [
  { label: 'Overview', icon: 'act' },
  { label: 'Tasks', icon: 'chk' },
  { label: 'Calendar', icon: 'cal' },
  { label: 'Chat', icon: 'msg' },
  { label: 'Reporting', icon: 'bar' },
  { label: 'Workflow', icon: 'wf' },
];

export const TOOL_NAV_ITEMS = [
  { label: 'Notifications', icon: 'bell', badge: 5 },
  { label: 'Members', icon: 'usr' },
  { label: 'Inbox', icon: 'inb' },
  { label: 'Integrations', icon: 'plug' },
];

export const FOOTER_NAV_ITEMS = [
  { label: 'Help Center', icon: 'help' },
  { label: 'Settings', icon: 'set' },
];

export const STATS_DATA = [
  { icon: 'usr', value: '216', label: 'Active Employees' },
  { icon: 'lay', value: '312', label: 'Active Projects' },
  { icon: 'bag', value: '184', label: 'Number of Task' },
  { icon: 'ok', value: '84.12%', label: 'Target Percentage Completed' },
];

export const VIEW_TABS = [
  { label: 'Kanban', icon: 'kan' },
  { label: 'Timeline', icon: 'tl' },
  { label: 'Spreadsheet', icon: 'tbl' },
  { label: 'Calendar', icon: 'cal' },
];

export const PRIORITY_MAP = {
  urgent: { className: 'urg', label: 'Urgent' },
  low: { className: 'low', label: 'Low' },
  med: { className: 'med', label: 'Medium' },
};

export const KANBAN_COLUMNS = [
  {
    name: 'Not Started',
    pillIcon: 'dashedCircle',
    bg: '#ebebea',
    fg: '#2a2a2a',
    showNewPage: false,
    items: [
      {
        id: 'WEB - 21',
        tag: 'urgent',
        title: 'Partone Consultancy Website',
        subtitle: 'New Homepage',
        due: 'March 21, 25',
        avatars: [0, 1, 2],
        comments: 13,
        date: 'March 16, 2025',
      },
      {
        id: 'WEB - 68',
        tag: 'med',
        title: 'Design Wireframes - Homepage',
        subtitle: 'New Homepage',
        due: 'Jan 12, 25',
        avatars: [3],
        comments: '08',
        date: 'Jan 02, 2025',
      },
    ],
  },
  {
    name: 'Pending',
    pillIcon: 'pendingDot',
    bg: '#fce2e7',
    fg: '#d63653',
    isPending: true,
    showNewPage: true,
    items: [],
  },
  {
    name: 'Completed',
    pillIcon: 'ok',
    bg: '#dcf5e4',
    fg: '#1a8443',
    showNewPage: false,
    items: [
      {
        id: 'WEB - 12',
        tag: 'low',
        title: 'MTC Design Approval',
        subtitle: 'New Homepage',
        due: 'March 10, 25',
        avatars: [0, 1, 4],
        comments: 10,
        date: 'March 04, 2025',
      },
      {
        id: 'WEB - 97',
        tag: 'med',
        title: 'Nexa Components Revision',
        subtitle: 'UI - Design System',
        due: 'March 29, 25',
        avatars: [2, 4],
        comments: 28,
        date: 'March 12, 2025',
      },
    ],
  },
  {
    name: 'Under Review',
    pillIcon: 'reviewSpark',
    bg: '#ece2fc',
    fg: '#7a35d6',
    showNewPage: true,
    items: [
      {
        id: 'WEB - 88',
        tag: 'urgent',
        title: 'V0.1 Components Design System',
        subtitle: 'Components & Elements',
        due: 'March 20, 25',
        avatars: [1],
        comments: 14,
        date: 'March 06, 2025',
      },
    ],
  },
];

export const FLOATING_PENDING_CARD = {
  id: 'WEB - 28',
  tag: 'urgent',
  title: 'Modify Content for Homepage',
  subtitle: 'New Homepage',
  due: 'May 23, 25',
  avatars: [0, 4],
  comments: 16,
  date: 'May 18, 2025',
};
