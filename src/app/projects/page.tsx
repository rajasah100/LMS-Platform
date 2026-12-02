"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import api from "@/api/client";
import ProjectCard, { AuthorBadge } from "@/components/ProjectCard";
import { useSEO } from "@/hooks/useSEO";
import PageHero from "@/components/PageHero";
import {
  FaProjectDiagram, FaLaptopCode, FaDatabase, FaRobot, FaSearch, FaUsers, FaCode,
  FaGithub, FaExternalLinkAlt, FaTimes, FaArrowRight,
} from "react-icons/fa";

const categories = ["All", "Web Development", "Machine Learning", "Generative AI", "Data Science", "Cybersecurity"];

const EASE = [0.22, 1, 0.36, 1];

// Popup with the full project description, every technology and the links.
const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
      >
        <div className="relative h-56 sm:h-72">
          <img src={project.thumbnail} alt="" className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
          >
            <FaTimes />
          </button>
          <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink">{project.category}</span>
        </div>
        <div className="p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold leading-tight text-ink">{project.title}</h2>
          {project.author && (
            <div className="mt-3 flex items-center gap-2.5">
              <AuthorBadge name={project.author} size="lg" />
              <div>
                <p className="text-sm font-bold text-ink">{project.author}</p>
                <p className="text-xs text-ink/50">Built during an AchieverPath course</p>
              </div>
            </div>
          )}
          <p className="mt-5 text-sm leading-relaxed text-ink/70">{project.description}</p>

          {project.techStack?.length > 0 && (
            <>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-ink/40">Built with</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <span key={t} className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-ink/70">
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:bg-ink/90">
                  <FaGithub /> View code
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <FaExternalLinkAlt size={12} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

// Large horizontal card for the highlighted project.
const FeaturedProject = ({ project, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: EASE }}
    onClick={() => onOpen(project)}
    className="group grid cursor-pointer overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl md:grid-cols-2"
  >
    <div className="relative h-60 overflow-hidden md:h-full md:min-h-[320px]">
      <img src={project.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-ink shadow">★ Featured project</span>
    </div>
    <div className="flex flex-col justify-center p-6 sm:p-10">
      <span className="w-fit rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">{project.category}</span>
      <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-ink transition-colors group-hover:text-primary-600 sm:text-3xl">
        {project.title}
      </h2>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/60 sm:text-base">{project.description}</p>
      {project.techStack?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.slice(0, 5).map((t) => (
            <span key={t} className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-ink/70">
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        {project.author && (
          <span className="flex items-center gap-2.5">
            <AuthorBadge name={project.author} size="lg" />
            <span className="text-sm font-bold text-ink">{project.author}</span>
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-2 text-sm font-bold text-primary-600">
          View project <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  </motion.div>
);

const CardSkeleton = () => (
  <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="overflow-hidden rounded-3xl border border-gray-100 bg-white">
        <div className="h-48 bg-gray-200" />
        <div className="space-y-3 p-5">
          <div className="h-5 w-4/5 rounded bg-gray-200" />
          <div className="h-3 w-full rounded bg-gray-100" />
          <div className="h-3 w-2/3 rounded bg-gray-100" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-16 rounded-full bg-gray-100" />
            <div className="h-6 w-16 rounded-full bg-gray-100" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// All projects are loaded once; category and search run on the client so
// switching is instant and the grid animates between states.
const Projects = () => {
  useSEO({
    title: "Student Projects",
    description: "Real projects built by AchieverPath students — data pipelines, full-stack apps, and GenAI tools.",
  });
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    api
      .get("/projects")
      .then((r) => setProjects(r.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, [projects]);

  const builders = useMemo(() => new Set(projects.map((p) => p.author).filter(Boolean)).size, [projects]);
  const techCount = useMemo(() => new Set(projects.flatMap((p) => p.techStack || [])).size, [projects]);

  // Spotlight only on the unfiltered view: the project marked "featured" in
  // admin, or the first one. It's then left out of the grid below.
  const browsing = active === "All" && !query.trim();
  const featured = browsing && projects.length > 3 ? projects.find((p) => p.featured) || projects[0] : null;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        p !== featured &&
        (active === "All" || p.category === active) &&
        (!q ||
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.author?.toLowerCase().includes(q) ||
          (p.techStack || []).some((t) => t.toLowerCase().includes(q)))
    );
  }, [projects, active, query, featured]);

  const resultCount = visible.length + (featured ? 1 : 0);

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaProjectDiagram, text: "Built by our students" }}
        title={
          <>
            Projects from the <span className="text-primary-600">AchieverPath community</span>
          </>
        }
        description="Real, working projects built during our courses — from data pipelines to full-stack apps to GenAI tools."
        stats={[
          { icon: FaProjectDiagram, value: loading ? "–" : projects.length, label: "Projects" },
          { icon: FaUsers, value: loading ? "–" : builders, label: "Student builders" },
          { icon: FaCode, value: loading ? "–" : techCount, label: "Technologies" },
        ]}
        tiles={
          projects.length >= 3
            ? projects.slice(0, 3).map((p) => ({ key: p._id, label: p.title, sub: p.author || p.category, image: p.thumbnail }))
            : [
                { icon: FaLaptopCode, label: "Full-stack apps", sub: "Built end to end" },
                { icon: FaDatabase, label: "Data pipelines", sub: "Real datasets" },
                { icon: FaRobot, label: "GenAI tools", sub: "LLM-powered apps" },
              ]
        }
      />

      <div className="container-x">
        {/* TOOLBAR */}
        <div className="mt-10 rounded-3xl border border-gray-100 bg-white p-3 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="-mx-1 overflow-x-auto px-1 lg:flex-1">
              <div className="flex w-max gap-1.5">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      active === c ? "text-white" : "text-ink/60 hover:bg-gray-50 hover:text-ink"
                    }`}
                  >
                    {active === c && (
                      <motion.span
                        layoutId="projects-active-category"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-primary-600 shadow-md"
                      />
                    )}
                    <span className="relative">
                      {c}
                      {!loading && counts[c] ? <span className="ml-1.5 text-xs opacity-60">{counts[c]}</span> : null}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="relative lg:w-72">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, tech or student…"
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {!loading && (
          <p className="mt-6 text-sm text-ink/50">
            Showing <span className="font-bold text-ink">{resultCount}</span> {resultCount === 1 ? "project" : "projects"}
            {active !== "All" && (
              <>
                {" "}in <span className="font-bold text-ink">{active}</span>
              </>
            )}
          </p>
        )}

        <div className="mt-6">
          {loading ? (
            <CardSkeleton />
          ) : resultCount === 0 ? (
            <div className="py-16 text-center">
              <FaProjectDiagram className="mx-auto text-4xl text-ink/15" />
              <p className="mt-4 text-sm text-ink/40">{query ? "No projects match your search." : "No projects in this category yet."}</p>
            </div>
          ) : (
            <>
              {featured && (
                <div className="mb-8">
                  <FeaturedProject project={featured} onOpen={setSelected} />
                </div>
              )}
              <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visible.map((p, i) => (
                    <ProjectCard key={p._id} project={p} index={i} onOpen={setSelected} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-700 to-primary-900 px-8 py-12 text-center sm:px-16"
        >
          <span className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <span className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-black/10 blur-2xl" />
          <h2 className="relative font-display text-2xl font-extrabold text-white sm:text-3xl">Build projects like these</h2>
          <p className="relative mx-auto mt-3 max-w-lg text-sm text-white/80">
            Every AchieverPath course ends with real, portfolio-ready projects — built with mentors guiding you at every step.
          </p>
          <Link
            href="/courses"
            className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-700 shadow-lg transition-transform hover:scale-105"
          >
            Explore courses <FaArrowRight size={12} />
          </Link>
        </motion.div>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={closeModal} />}</AnimatePresence>
    </div>
  );
};

export default Projects;
