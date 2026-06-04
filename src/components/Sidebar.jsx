import { motion } from 'framer-motion';
import { Activity, BarChart3, CalendarDays, CheckSquare, Grid2X2, Plus, Settings } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: Grid2X2 },
  { label: 'My Tasks', icon: CheckSquare },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Activity', icon: Activity },
  { label: 'Calendar', icon: CalendarDays },
  { label: 'Settings', icon: Settings }
];

export default function Sidebar({ activeView, setActiveView, onCreateTask }) {
  return (
    <aside className="sidebar">
      <div>
        <motion.div className="brand" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <span>Nexus</span> Flow
          <small>Enterprise Workspace V2.0</small>
        </motion.div>

        <nav className="nav-list" aria-label="Primary navigation">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const active = activeView === item.label;
            return (
              <motion.button
                key={item.label}
                type="button"
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => setActiveView(item.label)}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ x: 4 }}
                aria-pressed={active}
              >
                <Icon size={21} />
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <motion.button
          type="button"
          className="new-project"
          onClick={onCreateTask}
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={22} />
          New Task
        </motion.button>
        <div className="profile-card">
          <div className="avatar">AR</div>
          <div>
            <strong>Alex Rivera</strong>
            <span>Workspace Admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
