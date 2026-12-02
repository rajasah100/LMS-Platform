import Link from "next/link";
import { FaGraduationCap, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import TiltCard from "./motion/TiltCard";

const MAX_VISIBLE_ACHIEVEMENTS = 3;

const MentorCard = ({ mentor }) => {
  const commaIndex = mentor.title.lastIndexOf(",");
  const titleRole = commaIndex === -1 ? mentor.title : mentor.title.slice(0, commaIndex + 1);
  const titleOrg = commaIndex === -1 ? "" : mentor.title.slice(commaIndex + 1).trim();

  const visibleAchievements = mentor.achievements?.slice(0, MAX_VISIBLE_ACHIEVEMENTS) || [];
  const remainingAchievements = (mentor.achievements?.length || 0) - visibleAchievements.length;

  return (
    <TiltCard maxTilt={7} lift={18} className="group flex h-full min-h-[460px] w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-2xl">
      <div className="relative overflow-hidden">
        <img
          src={mentor.photo}
          alt={mentor.name}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {mentor.offersFreeSession && (
          <span className="absolute left-3 top-3 rounded-full bg-accent-400/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
            Free Session
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="font-display text-lg font-bold leading-snug text-ink">{mentor.name}</h3>
        <p className="mt-1 text-sm leading-snug text-ink/70">
          {titleRole}
          {titleOrg && <span className="font-semibold text-ink"> {titleOrg}</span>}
        </p>

        <p className="mt-3 flex items-center gap-2 rounded-lg bg-primary-50/60 px-2.5 py-1.5 text-xs font-medium text-ink/60">
          <FaGraduationCap className="shrink-0 text-primary-600" /> {mentor.education}
        </p>

        {visibleAchievements.length > 0 && (
          <ul className="mt-4 space-y-2">
            {visibleAchievements.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-ink/60">
                <FaCheckCircle className="mt-0.5 shrink-0 text-primary-500" />
                <span className="leading-snug">{a}</span>
              </li>
            ))}
            {remainingAchievements > 0 && (
              <li className="pl-5 text-xs font-semibold text-primary-600">+{remainingAchievements} more</li>
            )}
          </ul>
        )}

        <Link
          href={`/mentors/${mentor._id}`}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-full border border-primary-100 bg-primary-50 py-2.5 text-sm font-bold text-primary-600 transition-all duration-300 hover:bg-primary-600 hover:text-white"
        >
          See More <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </TiltCard>
  );
};

export default MentorCard;
