"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaBook, FaClock, FaCheckCircle, FaGift } from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];
const isFree = (c) => (c.discountPrice ?? c.price) <= 0;

// Homepage band for the free courses (final price 0): perks on the left,
// up to three compact course cards on the right. Hidden with no free courses.
const HomeFreeCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api
      .get("/courses")
      .then((r) => setCourses(r.data.filter(isFree)))
      .catch(() => {});
  }, []);

  if (courses.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-white to-primary-50 p-6 ring-1 ring-emerald-100 sm:p-10">
          <span className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-emerald-100/70 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-5 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="lg:col-span-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-sm">
                <FaGift /> 100% free
              </span>
              <h2 className="mt-4 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px]">
                Start learning <span className="text-emerald-600">for free</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/60 sm:text-base">
                Not sure where to begin? Try a free beginner course first — no payment, no commitment.
              </p>
              <ul className="mt-6 space-y-2.5">
                {["Every lesson unlocked", "Instant access after signup", "Track progress in My Learning"].map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-ink/75">
                    <FaCheckCircle className="text-emerald-500" /> {p}
                  </li>
                ))}
              </ul>
              <Link
                href="/courses?free=1"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700"
              >
                See all free courses <FaArrowRight size={12} />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-3">
              {courses.slice(0, 3).map((c, i) => (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: EASE }}
                >
                  <Link
                    href={`/courses/${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img src={c.thumbnail} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-black tracking-wide text-white shadow">
                        FREE
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[11px] font-bold text-emerald-600">{c.category}</span>
                      <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-ink group-hover:text-emerald-700">{c.title}</h3>
                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-ink/50">
                        <span className="flex items-center gap-1">
                          <FaBook /> {c.modules?.length || 0} lessons
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock /> {c.duration}
                        </span>
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-emerald-600">
                        Start free <FaArrowRight size={9} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFreeCourses;
