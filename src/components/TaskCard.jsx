import { motion } from 'framer-motion';
import { CalendarDays, GripVertical, Pencil, Save, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { priorities } from '../data/tasks.js';

export default function TaskCard({ task, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task);
  const priority = priorities[task.priority] || priorities.medium;
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : undefined
  };

  function saveEdit() {
    if (!draft.title.trim()) return;
    onUpdate(task.id, {
      title: draft.title.trim(),
      description: draft.description.trim(),
      priority: draft.priority,
      dueDate: draft.dueDate
    });
    setEditing(false);
  }

  function cancelEdit() {
    setDraft(task);
    setEditing(false);
  }

  return (
    <motion.article
      ref={setNodeRef}
      style={style}
      className={`task-card ${isDragging ? 'dragging' : ''}`}
      layout
      initial={{ opacity: 0, y: 18, rotateX: -8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -12 }}
      whileHover={{ y: -4, scale: 1.015 }}
    >
      <div className="card-glow" aria-hidden="true" />
      <div className="task-topline">
        <button className="drag-handle" type="button" aria-label="Drag task" {...attributes} {...listeners}>
          <GripVertical size={17} />
        </button>
        <span className={`priority-chip ${priority.color}`}>{priority.label}</span>
        <div className="card-actions">
          {editing ? (
            <>
              <button type="button" className="mini-action" onClick={saveEdit} aria-label="Save task">
                <Save size={16} />
              </button>
              <button type="button" className="mini-action" onClick={cancelEdit} aria-label="Cancel edit">
                <X size={16} />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="mini-action" onClick={() => setEditing(true)} aria-label="Edit task">
                <Pencil size={16} />
              </button>
              <button type="button" className="mini-action danger-action" onClick={() => onDelete(task.id)} aria-label="Delete task">
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>

      {editing ? (
        <div className="inline-editor">
          <input
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            aria-label="Task title"
          />
          <textarea
            value={draft.description}
            onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))}
            aria-label="Task description"
            rows="3"
          />
          <div className="edit-row">
            <select
              value={draft.priority}
              onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}
              aria-label="Task priority"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <input
              type="date"
              value={draft.dueDate}
              onChange={(event) => setDraft((current) => ({ ...current, dueDate: event.target.value }))}
              aria-label="Task due date"
            />
          </div>
        </div>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <div className="task-meta">
            <span><CalendarDays size={15} /> {task.dueDate || 'No due date'}</span>
            <span>Created {task.createdAt}</span>
          </div>
        </>
      )}
    </motion.article>
  );
}
