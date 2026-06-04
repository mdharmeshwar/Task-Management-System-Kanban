import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Clock3, Gauge, ListChecks } from 'lucide-react';
import Counter from './Counter.jsx';

const cards = [
  { key: 'total', label: 'Total Tasks', icon: ListChecks },
  { key: 'completed', label: 'Completed', icon: CheckCircle2 },
  { key: 'inProgress', label: 'In Progress', icon: Clock3 },
  { key: 'completionRate', label: 'Completion Rate', icon: Gauge, suffix: '%' },
  { key: 'highPriority', label: 'High Priority', icon: AlertTriangle }
];

export default function Analytics({ analytics }) {
  return (
    <section className="analytics-grid" aria-label="Task analytics">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.article
            className="metric-card"
            key={card.key}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            whileHover={{ y: -4 }}
          >
            <span className="metric-icon"><Icon size={20} /></span>
            <Counter value={analytics[card.key]} suffix={card.suffix || ''} />
            <p>{card.label}</p>
          </motion.article>
        );
      })}
    </section>
  );
}
