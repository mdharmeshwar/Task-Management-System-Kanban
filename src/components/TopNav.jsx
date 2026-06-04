import { motion } from 'framer-motion';
import { Bell, Moon, Plus, Search, SlidersHorizontal, UserCircle } from 'lucide-react';

export default function TopNav({ query, setQuery, priorityFilter, setPriorityFilter, onCreateTask }) {
  return (
    <header className="top-nav">
      <motion.label className="search-field" whileFocus={{ scale: 1.01 }}>
        <Search size={22} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search title or description..."
          aria-label="Global task search"
        />
      </motion.label>

      <div className="top-actions">
        <label className="filter-select">
          <SlidersHorizontal size={18} />
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            aria-label="Filter by priority"
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>
        <button type="button" className="icon-button" aria-label="Theme switch">
          <Moon size={20} />
        </button>
        <button type="button" className="icon-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="pulse-dot" />
        </button>
        <button type="button" className="icon-button profile-button" aria-label="User profile">
          <UserCircle size={22} />
        </button>
        <motion.button
          type="button"
          className="quick-add"
          onClick={onCreateTask}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Plus size={18} />
          Add Task
        </motion.button>
      </div>
    </header>
  );
}
