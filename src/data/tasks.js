export const columns = [
  { id: 'todo', title: 'To Do', tone: 'blue' },
  { id: 'progress', title: 'In Progress', tone: 'violet' },
  { id: 'done', title: 'Done', tone: 'cyan' }
];

export const priorities = {
  low: { label: 'Low', color: 'success' },
  medium: { label: 'Medium', color: 'warning' },
  high: { label: 'High', color: 'danger' }
};

export const seedTasks = [
  {
    id: 'task-1',
    title: 'Map onboarding intelligence signals',
    description: 'Audit new workspace events and define the signals that should appear in the executive summary.',
    priority: 'high',
    status: 'todo',
    dueDate: '2026-06-12',
    createdAt: '2026-06-02'
  },
  {
    id: 'task-2',
    title: 'Refine project velocity cards',
    description: 'Add polished counter motion and contextual priority labels for the analytics panel.',
    priority: 'medium',
    status: 'progress',
    dueDate: '2026-06-08',
    createdAt: '2026-06-01'
  },
  {
    id: 'task-3',
    title: 'QA drag feedback states',
    description: 'Validate highlighted drop zones, card lift, and keyboard-friendly task movement.',
    priority: 'medium',
    status: 'progress',
    dueDate: '2026-06-10',
    createdAt: '2026-05-30'
  },
  {
    id: 'task-4',
    title: 'Ship persistent kanban ordering',
    description: 'Store card edits, priority changes, and status transitions in local storage.',
    priority: 'low',
    status: 'done',
    dueDate: '2026-06-06',
    createdAt: '2026-05-29'
  }
];
