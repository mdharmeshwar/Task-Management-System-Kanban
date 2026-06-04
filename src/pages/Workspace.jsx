import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import AmbientBackground from '../components/AmbientBackground.jsx';
import Analytics from '../components/Analytics.jsx';
import Hero from '../components/Hero.jsx';
import KanbanBoard from '../components/KanbanBoard.jsx';
import Sidebar from '../components/Sidebar.jsx';
import TaskModal from '../components/TaskModal.jsx';
import TopNav from '../components/TopNav.jsx';
import { columns, priorities, seedTasks } from '../data/tasks.js';
import { useLocalTasks } from '../hooks/useLocalTasks.js';

export default function Workspace() {
  const { tasks, setTasks, analytics } = useLocalTasks();
  const [activeView, setActiveView] = useState('Dashboard');
  const [query, setQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const filteredTasks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesQuery = !normalized
        || String(task.title || '').toLowerCase().includes(normalized)
        || String(task.description || '').toLowerCase().includes(normalized);
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      return matchesQuery && matchesPriority;
    });
  }, [priorityFilter, query, tasks]);

  function createTask(form) {
    const today = new Date().toISOString().slice(0, 10);
    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        title: form.title.trim(),
        description: form.description.trim() || 'No description added yet.',
        priority: form.priority,
        dueDate: form.dueDate,
        createdAt: today,
        status: 'todo'
      },
      ...current
    ]);
    setModalOpen(false);
  }

  function resetWorkspace() {
    setTasks(seedTasks);
  }

  const viewProps = {
    tasks,
    filteredTasks,
    setTasks,
    analytics,
    query,
    priorityFilter,
    onCreateTask: () => setModalOpen(true),
    onResetWorkspace: resetWorkspace
  };

  return (
    <div className="app-shell">
      <AmbientBackground />
      <Sidebar activeView={activeView} setActiveView={setActiveView} onCreateTask={() => setModalOpen(true)} />
      <main className="workspace">
        <TopNav
          query={query}
          setQuery={setQuery}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          onCreateTask={() => setModalOpen(true)}
        />
        <motion.div
          className="workspace-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <ActiveView view={activeView} {...viewProps} />
        </motion.div>
      </main>
      <TaskModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={createTask} />
    </div>
  );
}

function ActiveView({ view, tasks, filteredTasks, setTasks, analytics, query, priorityFilter, onCreateTask, onResetWorkspace }) {
  if (view === 'My Tasks') {
    return <MyTasksView tasks={filteredTasks} setTasks={setTasks} query={query} priorityFilter={priorityFilter} />;
  }

  if (view === 'Analytics') {
    return <AnalyticsView analytics={analytics} tasks={tasks} />;
  }

  if (view === 'Activity') {
    return <ActivityView tasks={tasks} />;
  }

  if (view === 'Calendar') {
    return <CalendarView tasks={tasks} />;
  }

  if (view === 'Settings') {
    return <SettingsView onCreateTask={onCreateTask} onResetWorkspace={onResetWorkspace} taskCount={tasks.length} />;
  }

  return (
    <>
      <Hero analytics={analytics} />
      <Analytics analytics={analytics} />
      <KanbanBoard tasks={tasks} setTasks={setTasks} filteredTasks={filteredTasks} />
    </>
  );
}

function MyTasksView({ tasks, setTasks, query, priorityFilter }) {
  function moveTask(id, status) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, status } : task)));
  }

  return (
    <section className="utility-view">
      <ViewHeader eyebrow="My Tasks" title="Personal Execution Queue" meta={`${tasks.length} active result${tasks.length === 1 ? '' : 's'}`} />
      <div className="task-table">
        {tasks.map((task) => (
          <article className="task-row" key={task.id}>
            <span className={`priority-chip ${priorities[task.priority]?.color || 'warning'}`}>
              {priorities[task.priority]?.label || 'Medium'}
            </span>
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>
            <select value={task.status} onChange={(event) => moveTask(task.id, event.target.value)} aria-label="Move task">
              {columns.map((column) => (
                <option key={column.id} value={column.id}>{column.title}</option>
              ))}
            </select>
            <span>{task.dueDate || 'No due date'}</span>
          </article>
        ))}
        {!tasks.length && (
          <div className="empty-state">
            No tasks match {query ? `"${query}"` : priorityFilter === 'all' ? 'this view' : `${priorityFilter} priority`}.
          </div>
        )}
      </div>
    </section>
  );
}

function AnalyticsView({ analytics, tasks }) {
  const distribution = columns.map((column) => ({
    ...column,
    count: tasks.filter((task) => task.status === column.id).length
  }));

  return (
    <section className="utility-view">
      <ViewHeader eyebrow="Analytics" title="Operational Intelligence" meta={`${analytics.completionRate}% complete`} />
      <Analytics analytics={analytics} />
      <div className="insight-grid">
        {distribution.map((item) => (
          <article className="insight-card" key={item.id}>
            <span className={`column-light tone-dot-${item.tone}`} />
            <h3>{item.title}</h3>
            <strong>{item.count}</strong>
            <div className="progress-track">
              <span style={{ width: `${tasks.length ? (item.count / tasks.length) * 100 : 0}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ActivityView({ tasks }) {
  const events = tasks
    .slice()
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .map((task) => ({
      id: task.id,
      title: task.title,
      text: `${columns.find((column) => column.id === task.status)?.title || 'To Do'} · ${priorities[task.priority]?.label || 'Medium'} priority`,
      date: task.createdAt
    }));

  return (
    <section className="utility-view">
      <ViewHeader eyebrow="Activity" title="Workspace Signal Timeline" meta={`${events.length} events`} />
      <div className="timeline">
        {events.map((event) => (
          <article className="timeline-item" key={event.id}>
            <span />
            <div>
              <strong>{event.title}</strong>
              <p>{event.text}</p>
            </div>
            <time>{event.date}</time>
          </article>
        ))}
      </div>
    </section>
  );
}

function CalendarView({ tasks }) {
  const scheduled = tasks
    .filter((task) => task.dueDate)
    .slice()
    .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));

  return (
    <section className="utility-view">
      <ViewHeader eyebrow="Calendar" title="Delivery Schedule" meta={`${scheduled.length} dated task${scheduled.length === 1 ? '' : 's'}`} />
      <div className="calendar-list">
        {scheduled.map((task) => (
          <article className="calendar-card" key={task.id}>
            <div className="date-tile">
              <strong>{new Date(`${task.dueDate}T00:00:00`).toLocaleString('en', { day: '2-digit' })}</strong>
              <span>{new Date(`${task.dueDate}T00:00:00`).toLocaleString('en', { month: 'short' })}</span>
            </div>
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>
            <span className={`priority-chip ${priorities[task.priority]?.color || 'warning'}`}>
              {priorities[task.priority]?.label || 'Medium'}
            </span>
          </article>
        ))}
        {!scheduled.length && <div className="empty-state">No dated tasks yet.</div>}
      </div>
    </section>
  );
}

function SettingsView({ onCreateTask, onResetWorkspace, taskCount }) {
  return (
    <section className="utility-view">
      <ViewHeader eyebrow="Settings" title="Workspace Controls" meta={`${taskCount} persisted tasks`} />
      <div className="settings-grid">
        <article className="settings-card">
          <h3>Task Operations</h3>
          <p>Create a task from anywhere in the workspace or restore the demo task set.</p>
          <div className="settings-actions">
            <button type="button" className="quick-add" onClick={onCreateTask}>Add Task</button>
            <button type="button" className="glass-button" onClick={onResetWorkspace}>Reset Workspace</button>
          </div>
        </article>
        <article className="settings-card">
          <h3>Persistence</h3>
          <p>Tasks, edits, priorities, and column locations are saved automatically in local storage.</p>
          <span className="status-pill">Auto-save enabled</span>
        </article>
      </div>
    </section>
  );
}

function ViewHeader({ eyebrow, title, meta }) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <p>{meta}</p>
    </div>
  );
}
