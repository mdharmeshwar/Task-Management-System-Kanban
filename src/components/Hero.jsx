import { motion } from 'framer-motion';
import Counter from './Counter.jsx';

export default function Hero({ analytics }) {
  return (
    <section className="hero-panel">
      <div className="hero-vfx" aria-hidden="true" />
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <span className="eyebrow">Productivity Workspace</span>
        <h1>Organize projects, workflows and execution with intelligent task management.</h1>
        <p>
          A cinematic command center for high-velocity teams: persistent task intelligence, live priority signals,
          and a tactile Kanban workspace tuned for deep focus.
        </p>
      </motion.div>
      <div className="hero-stats">
        <div>
          <Counter value={analytics.total} suffix="" />
          <span>Total Tasks</span>
        </div>
        <div>
          <Counter value={analytics.completionRate} suffix="%" />
          <span>Completion Rate</span>
        </div>
        <div>
          <Counter value={analytics.highPriority} suffix="" />
          <span>High Priority</span>
        </div>
      </div>
    </section>
  );
}
