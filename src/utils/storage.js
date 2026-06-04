const STORAGE_KEY = 'nexus-flow:sprint-05-tasks';

export function loadTasks(fallback) {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Local storage can fail in private contexts. The app remains usable in memory.
  }
}
