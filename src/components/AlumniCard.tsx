import { motion } from "framer-motion";

const AlumniCard = ({ alumnus, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, rotateX: -25 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    viewport={{ once: true }}
    transition={{ delay: (index % 6) * 0.08, duration: 0.5 }}
    whileHover={{ y: -4, rotateX: 6, scale: 1.02 }}
    className="perspective-1000 flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
    style={{ transformPerspective: 900 }}
  >
    <div className="relative shrink-0">
      <img
        src={alumnus.photo}
        alt={alumnus.name}
        className="h-16 w-16 rounded-full object-cover ring-2 ring-primary-500"
      />
      <span
        className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white"
        style={{ backgroundColor: alumnus.orgColor || "#0C8A6C" }}
      >
        {alumnus.orgInitial}
      </span>
    </div>
    <div className="min-w-0">
      <p className="truncate font-display text-base font-bold text-ink">{alumnus.name}</p>
      <p className="truncate text-sm text-ink/50">{alumnus.role}</p>
      <p className="truncate text-sm font-bold text-primary-600">{alumnus.organization}</p>
    </div>
  </motion.div>
);

export default AlumniCard;
