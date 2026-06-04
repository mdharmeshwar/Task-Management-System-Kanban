import { AnimatePresence, motion } from 'framer-motion';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard.jsx';

export default function KanbanColumn({ column, tasks, activeColumn, onDelete, onUpdate }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <motion.section
      ref={setNodeRef}
      className={`kanban-column tone-${column.tone} ${isOver || activeColumn === column.id ? 'drop-active' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="column-header">
        <div>
          <span className="column-light" />
          <h2>{column.title}</h2>
        </div>
        <strong>{tasks.length}</strong>
      </header>
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="task-stack">
          <AnimatePresence initial={false}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onDelete={onDelete} onUpdate={onUpdate} />
            ))}
          </AnimatePresence>
          {!tasks.length && <div className="empty-drop">Drop tasks here</div>}
        </div>
      </SortableContext>
    </motion.section>
  );
}
