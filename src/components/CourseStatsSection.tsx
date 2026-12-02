"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";
import {
  FaArrowRight, FaCode, FaBrain, FaRobot, FaChartBar, FaShieldAlt, FaLayerGroup, FaCalendarAlt,
} from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];

// Same tracks (and icons) as the navbar's category bar.
const TRACKS = [
  { label: "DSA", icon: FaCode },
  { label: "Machine Learning", icon: FaBrain },
  { label: "Generative AI", icon: FaRobot },
  { label: "Data Science", icon: FaChartBar },
  { label: "Cybersecurity", icon: FaShieldAlt },
  { label: "Full Stack", icon: FaLayerGroup },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: EASE, delay },
});

// Three course thumbnails fanned out and gently floating.
const ThumbFan = ({ courses }) => {
  const reduce = useReducedMotion();
  const poses = [
    { rotate: -12, x: -70, y: 14, z: 1 },
    { rotate: 0, x: 0, y: -6, z: 3 },
    { rotate: 12, x: 70, y: 14, z: 2 },
  ];
  return (
    <div className="relative mx-auto h-40 w-full max-w-xs sm:h-44">
      {courses.slice(0, 3).map((c, i) => (
        <motion.div
          key={c._id}
          initial={{ opacity: 0, y: 40, rotate: 0, x: 0 }}
          whileInView={{ opacity: 1, ...poses[i] }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.1 }}
          style={{ zIndex: poses[i].z }}
          className="absolute left-1/2 top-1/2 -ml-[70px] -mt-[52px]"
        >
          <motion.div
            animate={reduce ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 3.5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            className="h-[104px] w-[140px] overflow-hidden rounded-2xl border-4 border-white/90 bg-white shadow-2xl"
          >
            {c.thumbnail ? (
              <img src={c.thumbnail} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-primary-300" />
            )}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

const CourseStatsSection = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api
      .get("/courses")
      .then((r) => setCourses(r.data))
      .catch(() => {});
  }, []);

  if (courses.length === 0) return null;

  const countFor = (label) => courses.filter((c) => c.category === label).length;
  const ongoing = courses.filter((c) => c.status === "Ongoing");
  const upcoming = courses.filter((c) => c.status === "Upcoming");
  const activeTracks = TRACKS.filter((t) => countFor(t.label) > 0).length;

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <motion.div {...reveal()} className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">
              Explore our classes and master trending skills!
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
              Dive Into <span className="text-primary-600">What's Hot Right Now!</span>
            </h2>
          </div>
          <Link href="/courses" className="text-sm font-bold text-primary-600 hover:underline">
            View all courses →
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* ALL COURSES */}
          <motion.div
            {...reveal(0.05)}
            className="relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-900 p-7 text-white shadow-lg sm:p-8 lg:col-span-5"
          >
            <motion.span
              animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <span className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-black/15 blur-2xl" />

            <span className="relative w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white/90">
              All courses
            </span>

            <div className="relative my-8 flex-1">
              <ThumbFan courses={courses} />
            </div>

            <div className="relative flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-end gap-4">
                <CountUp
                  end={courses.length}
                  duration={1.6}
                  enableScrollSpy
                  scrollSpyOnce
                  className="font-display text-[80px] font-black leading-[0.8] tracking-[-4px]"
                />
                <div className="mb-1">
                  <p className="font-display text-xl font-extrabold leading-tight">Courses to explore</p>
                  <p className="mt-1 text-sm text-white/70">across {activeTracks} in-demand tracks</p>
                </div>
              </div>
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-700 shadow-lg transition-transform hover:scale-105"
              >
                Explore all <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* TRENDING TRACKS */}
            <motion.div {...reveal(0.12)} className="rounded-3xl border border-gray-100 bg-gray-50/70 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-extrabold text-ink">Trending tracks</h3>
                <span className="text-xs font-semibold text-ink/40">Pick one to start</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {TRACKS.map((t, i) => {
                  const n = countFor(t.label);
                  return (
                    <motion.div
                      key={t.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.4, ease: EASE }}
                    >
                      <Link
                        href={`/courses?category=${encodeURIComponent(t.label)}`}
                        className="group flex h-full flex-col items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-600 hover:bg-primary-600 hover:shadow-lg sm:flex-row sm:items-center"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-white/15 group-hover:text-white">
                          <t.icon />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold leading-snug text-ink transition-colors group-hover:text-white sm:truncate">{t.label}</span>
                          <span className="block text-xs text-ink/50 transition-colors group-hover:text-white/75">
                            {n > 0 ? `${n} ${n === 1 ? "course" : "courses"}` : "Coming soon"}
                          </span>
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* BATCH STATUS */}
            <div className="grid flex-1 gap-5 sm:grid-cols-2">
              <motion.div {...reveal(0.2)} className="flex flex-col rounded-3xl bg-primary-50 p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold text-ink">
                    <span className="relative flex h-2.5 w-2.5">
                      {ongoing.length > 0 && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      )}
                      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${ongoing.length > 0 ? "bg-emerald-500" : "bg-gray-300"}`} />
                    </span>
                    Ongoing batches
                  </span>
                  <span className="text-xs font-semibold text-ink/40">Live now</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <CountUp
                    end={ongoing.length}
                    duration={1.6}
                    enableScrollSpy
                    scrollSpyOnce
                    className="font-display text-5xl font-black leading-none text-primary-700"
                  />
                  {ongoing.length > 0 && (
                    <div className="flex -space-x-3">
                      {ongoing.slice(0, 4).map((c) => (
                        <img
                          key={c._id}
                          src={c.thumbnail}
                          alt={c.title}
                          title={c.title}
                          className="h-10 w-10 rounded-full border-2 border-white object-cover shadow"
                        />
                      ))}
                      {ongoing.length > 4 && (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-primary-600 text-xs font-bold text-white shadow">
                          +{ongoing.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs text-ink/50">
                  {ongoing.length > 0 ? "Join a running batch and catch up with mentor help." : "No batch is running at the moment."}
                </p>
              </motion.div>

              <motion.div {...reveal(0.28)} className="flex flex-col rounded-3xl border border-dashed border-primary-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold text-ink">
                    <FaCalendarAlt className="text-primary-600" /> Upcoming batches
                  </span>
                  <span className="text-xs font-semibold text-ink/40">Starting soon</span>
                </div>
                {upcoming.length > 0 ? (
                  <>
                    <CountUp
                      end={upcoming.length}
                      duration={1.6}
                      enableScrollSpy
                      scrollSpyOnce
                      className="mt-4 font-display text-5xl font-black leading-none text-primary-700"
                    />
                    <p className="mt-3 line-clamp-2 text-xs text-ink/50">{upcoming.map((c) => c.title).join(" · ")}</p>
                  </>
                ) : (
                  <>
                    <p className="mt-4 font-display text-2xl font-extrabold leading-tight text-ink">New batches soon</p>
                    <Link href="/contact" className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-bold text-primary-600 hover:underline">
                      Get notified <FaArrowRight size={10} />
                    </Link>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseStatsSection;
