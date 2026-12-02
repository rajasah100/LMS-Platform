"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];

const Author = ({ name, light = false }) =>
  name ? (
    <span className={`flex items-center gap-2 text-xs font-semibold ${light ? "text-white/90" : "text-ink/70"}`}>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
          light ? "bg-white/20 text-white" : "bg-primary-100 text-primary-700"
        }`}
      >
        {name.trim().charAt(0).toUpperCase()}
      </span>
      {name}
    </span>
  ) : null;

// "Built by our students": the featured project as a large card plus two
// smaller ones — proof that learners ship real work. Hidden with no projects.
const HomeProjectsSection = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api
      .get("/projects")
      .then((r) => {
        const all = r.data;
        const lead = all.find((p) => p.featured) || all[0];
        setProjects(lead ? [lead, ...all.filter((p) => p !== lead)].slice(0, 3) : []);
      })
      .catch(() => {});
  }, []);

  if (projects.length === 0) return null;
  const [lead, ...rest] = projects;

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">Real work, not just certificates</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
              Built by <span className="text-primary-600">our students</span>
            </h2>
          </div>
          <Link href="/projects" className="text-sm font-bold text-primary-600 hover:underline">
            View all projects →
          </Link>
        </motion.div>

        <div className={`mt-10 grid gap-5 ${rest.length ? "lg:grid-cols-5" : ""}`}>
          {/* LEAD PROJECT */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className={rest.length ? "lg:col-span-3" : ""}
          >
            <Link href="/projects" className="group relative block h-full min-h-[340px] overflow-hidden rounded-3xl shadow-lg">
              <img src={lead.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />
              <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-ink shadow">★ Featured</span>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">{lead.category}</span>
                <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">{lead.title}</h3>
                <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/80">{lead.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <Author name={lead.author} light />
                  {lead.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {lead.techStack.slice(0, 4).map((t) => (
                        <span key={t} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>

          {/* TWO SMALLER PROJECTS */}
          {rest.length > 0 && (
            <div className="grid gap-5 lg:col-span-2">
              {rest.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: EASE }}
                >
                  <Link
                    href="/projects"
                    className="group flex h-full gap-4 overflow-hidden rounded-3xl border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative w-2/5 shrink-0 overflow-hidden rounded-2xl">
                      <img src={p.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col py-2 pr-2">
                      <span className="w-fit rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-bold text-primary-700">{p.category}</span>
                      <h3 className="mt-2 line-clamp-2 font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-primary-600">
                        {p.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-ink/55">{p.description}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <Author name={p.author} />
                        <FaArrowRight size={11} className="shrink-0 text-primary-600 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeProjectsSection;
