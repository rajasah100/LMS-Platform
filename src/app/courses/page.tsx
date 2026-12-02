"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import api from "@/api/client";
import CourseCardDetailed from "@/components/CourseCardDetailed";
import { useSEO } from "@/hooks/useSEO";
import PageHero from "@/components/PageHero";
import { FaGraduationCap, FaCode, FaBrain, FaRobot, FaSearch, FaLayerGroup, FaStar, FaChevronDown } from "react-icons/fa";

const categories = ["All", "DSA", "Machine Learning", "Generative AI", "Data Science", "Cybersecurity", "Full Stack"];

const sortOptions = [
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
];

const priceOf = (c) => c.discountPrice ?? c.price ?? 0;

const sorters = {
  popular: (a, b) => (b.enrolledCount || 0) - (a.enrolledCount || 0) || (b.rating || 0) - (a.rating || 0),
  "price-asc": (a, b) => priceOf(a) - priceOf(b),
  "price-desc": (a, b) => priceOf(b) - priceOf(a),
  newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
};

const CardSkeleton = () => (
  <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="overflow-hidden rounded-3xl border border-gray-100 bg-white">
        <div className="h-48 bg-gray-200" />
        <div className="space-y-3 p-5">
          <div className="h-4 w-24 rounded-full bg-gray-100" />
          <div className="h-5 w-4/5 rounded bg-gray-200" />
          <div className="h-3 w-full rounded bg-gray-100" />
          <div className="h-3 w-2/3 rounded bg-gray-100" />
          <div className="flex justify-between pt-4">
            <div className="h-6 w-20 rounded bg-gray-200" />
            <div className="h-9 w-24 rounded-full bg-gray-200" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// All courses are loaded once; category, search and sort run on the client
// so switching is instant and the grid can animate between states.
const CoursesContent = () => {
  useSEO({
    title: "All Courses",
    description: "Browse DSA, Machine Learning, Generative AI, Data Science and Cybersecurity courses — mentor-led and project-based.",
  });
  const searchParams = useSearchParams();
  const initialCategory = categories.includes(searchParams.get("category")) ? searchParams.get("category") : "All";
  const [courses, setCourses] = useState([]);
  const [active, setActive] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [freeOnly, setFreeOnly] = useState(searchParams.get("free") === "1");
  const [loading, setLoading] = useState(true);

  // Follow navbar category links (/courses?category=…) while already on the page.
  useEffect(() => {
    setActive(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    api
      .get("/courses")
      .then((r) => setCourses(r.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = { All: courses.length };
    courses.forEach((x) => (c[x.category] = (c[x.category] || 0) + 1));
    return c;
  }, [courses]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses
      .filter(
        (c) =>
          (active === "All" || c.category === active) &&
          (!freeOnly || priceOf(c) <= 0) &&
          (!q || c.title?.toLowerCase().includes(q) || c.shortDescription?.toLowerCase().includes(q) || c.category?.toLowerCase().includes(q))
      )
      .sort(sorters[sort]);
  }, [courses, active, query, sort, freeOnly]);

  const freeCount = courses.filter((c) => priceOf(c) <= 0).length;

  const rated = courses.filter((c) => c.rating > 0);
  const avgRating = rated.length ? (rated.reduce((s, c) => s + c.rating, 0) / rated.length).toFixed(1) : null;

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaGraduationCap, text: "All courses" }}
        title={
          <>
            Pick your track, <span className="text-primary-600">start your journey</span>
          </>
        }
        description="Every course pairs live mentorship with hands-on projects and ends with internship + placement support."
        stats={[
          { icon: FaGraduationCap, value: loading ? "–" : courses.length, label: "Courses" },
          { icon: FaLayerGroup, value: loading ? "–" : Object.keys(counts).length - 1, label: "Tracks" },
          ...(avgRating ? [{ icon: FaStar, value: avgRating, label: "Avg. rating" }] : []),
        ]}
        tiles={
          courses.length >= 3
            ? courses.slice(0, 3).map((c) => ({ key: c._id, label: c.title, sub: `${c.category} · ${c.duration}`, image: c.thumbnail }))
            : [
                { icon: FaCode, label: "Data Structures & Algorithms", sub: "Crack coding interviews" },
                { icon: FaBrain, label: "Machine Learning", sub: "Build real ML models" },
                { icon: FaRobot, label: "Generative AI", sub: "LLMs, RAG and agents" },
              ]
        }
      />

      <div className="container-x">
        {/* TOOLBAR */}
        <div className="mt-10 rounded-3xl border border-gray-100 bg-white p-3 shadow-sm">
          <div className="-mx-1 overflow-x-auto px-1">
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
                      layoutId="courses-active-category"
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

          <div className="mt-3 flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row">
            <div className="relative flex-1">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses…"
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary-500 focus:bg-white"
              />
            </div>
            {freeCount > 0 && (
              <button
                type="button"
                onClick={() => setFreeOnly((f) => !f)}
                aria-pressed={freeOnly}
                className={`flex shrink-0 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  freeOnly
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-gray-200 bg-gray-50 text-ink/70 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${freeOnly ? "bg-white" : "bg-emerald-500"}`} />
                Free only <span className="text-xs opacity-70">{freeCount}</span>
              </button>
            )}
            <div className="relative sm:w-56">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort courses"
                className="w-full appearance-none rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-4 pr-10 text-sm font-medium text-ink outline-none focus:border-primary-500"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-ink/40" />
            </div>
          </div>
        </div>

        {!loading && (
          <p className="mt-6 text-sm text-ink/50">
            Showing <span className="font-bold text-ink">{visible.length}</span>
            {freeOnly ? " free" : ""} {visible.length === 1 ? "course" : "courses"}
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
          ) : visible.length === 0 ? (
            <div className="py-16 text-center">
              <FaGraduationCap className="mx-auto text-4xl text-ink/15" />
              <p className="mt-4 text-sm text-ink/40">{query ? "No courses match your search." : "No courses in this category yet."}</p>
            </div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((c, i) => (
                  <CourseCardDetailed key={c._id} course={c} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

const Courses = () => (
  <Suspense fallback={null}>
    <CoursesContent />
  </Suspense>
);

export default Courses;
