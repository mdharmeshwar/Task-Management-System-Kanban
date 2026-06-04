import { useEffect, useMemo, useState } from 'react';
import { seedTasks } from '../data/tasks.js';
import { loadTasks, saveTasks } from '../utils/storage.js';

function normalizeTask(task, index) {
  const fallback = seedTasks[index % seedTasks.length] || seedTasks[0];
  const allowedStatuses = ['todo', 'progress', 'done'];
  const allowedPriorities = ['low', 'medium', 'high'];

  return {
    id: String(task?.id || fallback.id || `task-${index + 1}`),
    title: String(task?.title || fallback.title || 'Untitled task'),
    description: String(task?.description || fallback.description || 'No description added yet.'),
    priority: allowedPriorities.includes(task?.priority) ? task.priority : fallback.priority || 'medium',
    status: allowedStatuses.includes(task?.status) ? task.status : fallback.status || 'todo',
    dueDate: String(task?.dueDate || fallback.dueDate || ''),
    createdAt: String(task?.createdAt || fallback.createdAt || new Date().toISOString().slice(0, 10))
  };
}

function normalizeTasks(tasks) {
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return seedTasks;
  }

  return tasks.map(normalizeTask);
}

export function useLocalTasks() {
  const [tasks, setTasks] = useState(() => normalizeTasks(loadTasks(seedTasks)));

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const analytics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.status === 'done').length;
    const inProgress = tasks.filter((task) => task.status === 'progress').length;
    const highPriority = tasks.filter((task) => task.priority === 'high').length;
    const completionRate = total ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, highPriority, completionRate };
  }, [tasks]);

  return { tasks, setTasks, analytics };
}
