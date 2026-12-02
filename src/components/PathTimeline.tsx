import { motion } from "framer-motion";

const milestones = [
  { label: "Learn", desc: "Master core concepts with structured, project-based curriculum.", pos: { x: 60, y: 210 } },
  { label: "Build", desc: "Ship real projects reviewed by mentors from top tech companies.", pos: { x: 260, y: 70 } },
  { label: "Intern", desc: "Apply your skills in guided internships with partner companies.", pos: { x: 460, y: 210 } },
  { label: "Get Placed", desc: "Land interviews with resume, portfolio and mock-interview support.", pos: { x: 660, y: 70 } },
];

const PathTimeline = () => {
  return (
    <div className="relative mx-auto max-w-5xl">
      <svg viewBox="0 0 720 280" className="hidden w-full md:block" fill="none">
        <motion.path
          d="M60 210 C 140 210, 180 70, 260 70 S 380 210, 460 210 S 580 70, 660 70"
          stroke="#3949de"
          strokeWidth="3"
          strokeDasharray="8 8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        {milestones.map((m, i) => (
          <g key={m.label}>
            <motion.circle
              cx={m.pos.x}
              cy={m.pos.y}
              r="9"
              fill="#f5a412"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.3, type: "spring", stiffness: 300 }}
            />
          </g>
        ))}
      </svg>

      <div className="grid gap-8 md:absolute md:inset-0 md:grid-cols-4 md:gap-0">
        {milestones.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.3, duration: 0.5 }}
            className="md:absolute md:w-48 md:-translate-x-1/2"
            style={{
              left: `${(m.pos.x / 720) * 100}%`,
              top: `${(m.pos.y / 280) * 100 + (i % 2 === 0 ? 8 : -22)}%`,
            }}
          >
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-md">
              <span className="mb-1 block font-display text-sm font-bold text-primary-700">
                0{i + 1} · {m.label}
              </span>
              <p className="text-xs leading-relaxed text-ink/60">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PathTimeline;
