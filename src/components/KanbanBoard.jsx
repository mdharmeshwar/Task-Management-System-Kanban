import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { columns } from '../data/tasks.js';
import KanbanColumn from './KanbanColumn.jsx';

function findTask(tasks, id) {
  return tasks.find((task) => task.id === id);
}

function findContainer(tasks, id) {
  if (columns.some((column) => column.id === id)) return id;
  return tasks.find((task) => task.id === id)?.status;
}

export default function KanbanBoard({ tasks, setTasks, filteredTasks }) {
  const [activeTask, setActiveTask] = useState(null);
  const [activeColumn, setActiveColumn] = useState(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const grouped = useMemo(() => {
    return columns.reduce((accumulator, column) => {
      accumulator[column.id] = filteredTasks.filter((task) => task.status === column.id);
      return accumulator;
    }, {});
  }, [filteredTasks]);

  function updateTask(id, patch) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function handleDragStart(event) {
    const task = findTask(tasks, event.active.id);
    setActiveTask(task);
    setActiveColumn(task?.status || null);
  }

  function handleDragOver(event) {
    const { active, over } = event;
    if (!over) return;
    const activeContainer = findContainer(tasks, active.id);
    const overContainer = findContainer(tasks, over.id);
    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    setTasks((current) => {
      const activeIndex = current.findIndex((task) => task.id === active.id);
      const overIndex = current.findIndex((task) => task.id === over.id);
      const moved = { ...current[activeIndex], status: overContainer };
      const next = current.filter((task) => task.id !== active.id);
      const insertAt = overIndex >= 0 ? next.findIndex((task) => task.id === over.id) : next.length;
      next.splice(insertAt < 0 ? next.length : insertAt, 0, moved);
      return next;
    });
    setActiveColumn(overContainer);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveTask(null);
    setActiveColumn(null);
    if (!over) return;

    const activeContainer = findContainer(tasks, active.id);
    const overContainer = findContainer(tasks, over.id);
    if (!activeContainer || !overContainer) return;

    setTasks((current) => {
      const activeIndex = current.findIndex((task) => task.id === active.id);
      const overIndex = current.findIndex((task) => task.id === over.id);
      if (activeIndex < 0 || overIndex < 0 || activeIndex === overIndex) return current;
      const moved = current[activeIndex].status === overContainer
        ? current[activeIndex]
        : { ...current[activeIndex], status: overContainer };
      const replaced = current.map((task) => (task.id === active.id ? moved : task));
      return arrayMove(replaced, activeIndex, overIndex);
    });
  }

  return (
    <section className="board-section" aria-label="Kanban workspace">
      <div className="section-title">
        <div>
          <span className="eyebrow">Kanban Workspace</span>
          <h2>Execution Board</h2>
        </div>
        <p>{filteredTasks.length} visible task{filteredTasks.length === 1 ? '' : 's'}</p>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={grouped[column.id]}
              activeColumn={activeColumn}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          ))}
        </div>
        <DragOverlay>
          <AnimatePresence>
            {activeTask && (
              <motion.div className="drag-preview" initial={{ rotate: -2 }} animate={{ rotate: 3 }}>
                <strong>{activeTask.title}</strong>
                <span>{activeTask.description}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </DragOverlay>
      </DndContext>
    </section>
  );
}
