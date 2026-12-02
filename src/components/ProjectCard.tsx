"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const MAX_TECH = 3;

// Round initial badge for the student who built the project.
export const AuthorBadge = ({ name, size = "sm" }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-full bg-primary-100 font-bold text-primary-700 ${
      size === "lg" ? "h-10 w-10 text-sm" : "h-7 w-7 text-[11px]"
    }`}
  >
    {(name || "?").trim().charAt(0).toUpperCase()}
  </span>
);

// Link buttons stop the click from also opening the card's detail popup.
const LinkButton = ({ href, icon: Icon, label, dark = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold shadow-lg transition-transform hover:scale-105 ${
      dark ? "bg-ink text-white" : "bg-white text-ink"
    }`}
  >
    <Icon size={12} /> {label}
  </a>
);

const ProjectCard = ({ project, index = 0, onOpen }) => {
  const tech = project.techStack || [];
  const extra = tech.length - MAX_TECH;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onOpen?.(project)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen?.(project))}
      role="button"
      tabIndex={0}
      aria-label={`Project details: ${project.title}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm outline-none transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-100 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.thumbnail}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm">{project.category}</span>
        {project.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-ink shadow">★ Featured</span>
        )}

        {/* links slide up on hover */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {project.githubUrl && <LinkButton href={project.githubUrl} icon={FaGithub} label="View code" dark />}
            {project.liveUrl && <LinkButton href={project.liveUrl} icon={FaExternalLinkAlt} label="Live demo" />}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-primary-600">{project.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/60">{project.description}</p>

        {tech.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tech.slice(0, MAX_TECH).map((t) => (
              <span key={t} className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-ink/70">
                {t}
              </span>
            ))}
            {extra > 0 && (
              <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-bold text-primary-700">+{extra}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
          {project.author ? (
            <span className="flex min-w-0 items-center gap-2">
              <AuthorBadge name={project.author} />
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold text-ink">{project.author}</span>
                <span className="block text-[11px] text-ink/40">Student builder</span>
              </span>
            </span>
          ) : (
            <span />
          )}
          <span className="shrink-0 text-xs font-bold text-primary-600">View project →</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
