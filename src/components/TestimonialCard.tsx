import { FaQuoteRight, FaStar } from "react-icons/fa";
import TiltCard from "./motion/TiltCard";

const TestimonialCard = ({ t }) => (
  <TiltCard maxTilt={6} lift={14} className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
    <div className="flex items-start justify-between">
      <FaQuoteRight className="text-3xl text-primary-100" />
      <div className="flex text-accent-400">
        {Array.from({ length: t.rating || 5 }).map((_, i) => <FaStar key={i} size={14} />)}
      </div>
    </div>
    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/70">&ldquo;{t.message}&rdquo;</p>
    <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
      <img
        src={t.photo || `https://api.dicebear.com/7.x/initials/svg?seed=${t.name}`}
        alt={t.name}
        className="h-11 w-11 rounded-full object-cover ring-2 ring-primary-100"
      />
      <div>
        <p className="font-display text-sm font-bold text-ink">{t.name}</p>
        <p className="text-xs text-ink/50">{t.role}</p>
        {t.company && <p className="text-xs font-semibold text-primary-600">@{t.company}</p>}
      </div>
    </div>
  </TiltCard>
);

export default TestimonialCard;
