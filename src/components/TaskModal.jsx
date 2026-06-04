import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Flag, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const blankTask = {
  title: '',
  description: '',
  priority: 'medium',
  dueDate: ''
};

export default function TaskModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(blankTask);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setForm(blankTask);
    setError('');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, open]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submitTask(event) {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }
    onSubmit(form);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.form
            className="task-modal"
            onSubmit={submitTask}
            initial={{ opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 26, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="task-modal-title"
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">Quick Add</span>
                <h2 id="task-modal-title">Create task</h2>
              </div>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close modal">
                <X size={20} />
              </button>
            </div>

            <label className="field">
              <span>Title</span>
              <input
                autoFocus
                value={form.title}
                onChange={(event) => updateField('title', event.target.value)}
                placeholder="Name the task"
              />
            </label>
            <label className="field">
              <span>Description</span>
              <textarea
                value={form.description}
                onChange={(event) => updateField('description', event.target.value)}
                placeholder="Add context, scope, or acceptance criteria"
                rows="4"
              />
            </label>
            <div className="field-row">
              <label className="field">
                <span><Flag size={15} /> Priority</span>
                <select value={form.priority} onChange={(event) => updateField('priority', event.target.value)}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </label>
              <label className="field">
                <span><Calendar size={15} /> Due Date</span>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(event) => updateField('dueDate', event.target.value)}
                />
              </label>
            </div>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="submit-task">Create Task</button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
