"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaClock, FaBook, FaChevronDown, FaDownload, FaArrowRight, FaStar, FaUsers } from "react-icons/fa";
import EnrollmentModal from "./EnrollmentModal";
import { useStudentAuth } from "../context/StudentAuthContext";

const aiIntegratedCategories = ["Generative AI", "Machine Learning", "Cybersecurity"];

const levelStyles = {
  Beginner: "bg-emerald-50 text-emerald-700",
  Intermediate: "bg-amber-50 text-amber-700",
  Advanced: "bg-rose-50 text-rose-700",
};

const statusStyles = {
  Ongoing: "bg-emerald-500",
  Upcoming: "bg-sky-500",
  Completed: "bg-gray-400",
};

const formatRs = (n) => `Rs ${Number(n).toLocaleString("en-IN")}`;

const CourseCardDetailed = ({ course, index = 0 }) => {
  const [open, setOpen] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const { student } = useStudentAuth();
  const router = useRouter();

  const moduleCount = course.modules?.length || course.curriculum?.length || 0;
  const finalPrice = course.discountPrice ?? course.price;
  const isFree = finalPrice <= 0;
  const savePct =
    course.discountPrice && course.price > course.discountPrice
      ? Math.round(((course.price - course.discountPrice) / course.price) * 100)
      : 0;
  const detailsHref = `/courses/${course.slug}`;

  const handleDownload = () => {
    if (course.syllabusUrl) {
      window.open(course.syllabusUrl, "_blank", "noopener,noreferrer");
    } else {
      toast("Syllabus PDF not uploaded yet for this course.");
    }
  };

  const handleEnrollClick = () => {
    if (!student) {
      toast("Please log in to enroll in a course.");
      router.push("/login");
      return;
    }
    setEnrollOpen(true);
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: (index % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-100 hover:shadow-2xl"
      >
        {/* THUMBNAIL */}
        <Link href={detailsHref} className="relative block h-48 overflow-hidden" aria-label={course.title}>
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-primary-500 to-primary-800" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm">{course.category}</span>
            {aiIntegratedCategories.includes(course.category) && (
              <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">✦ AI</span>
            )}
          </div>
          {isFree ? (
            <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-black tracking-wide text-white shadow">
              FREE
            </span>
          ) : (
            savePct > 0 && (
              <span className="absolute right-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow">
                Save {savePct}%
              </span>
            )
          )}
          {course.status && (
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              <span className={`h-1.5 w-1.5 rounded-full ${statusStyles[course.status] || statusStyles.Ongoing}`} />
              {course.status} batch
            </span>
          )}
        </Link>

        {/* BODY */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {course.level && (
              <span className={`rounded-full px-2.5 py-0.5 font-bold ${levelStyles[course.level] || levelStyles.Beginner}`}>{course.level}</span>
            )}
            {course.rating > 0 && (
              <span className="flex items-center gap-1 font-bold text-ink/70">
                <FaStar className="text-amber-400" /> {Number(course.rating).toFixed(1)}
              </span>
            )}
            {course.enrolledCount > 0 && (
              <span className="flex items-center gap-1 text-ink/50">
                <FaUsers /> {course.enrolledCount.toLocaleString("en-IN")} learners
              </span>
            )}
          </div>

          <Link href={detailsHref}>
            <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-primary-600">
              {course.title}
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/60">{course.shortDescription}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-ink/60">
            {moduleCount > 0 &&
              (course.modules?.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  aria-expanded={open}
                  className="flex items-center gap-1.5 transition-colors hover:text-primary-600"
                >
                  <FaBook className="text-ink/40" /> {moduleCount} modules
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <FaChevronDown size={9} />
                  </motion.span>
                </button>
              ) : (
                <span className="flex items-center gap-1.5">
                  <FaBook className="text-ink/40" /> {moduleCount} modules
                </span>
              ))}
            {course.duration && (
              <span className="flex items-center gap-1.5">
                <FaClock className="text-ink/40" /> {course.duration}
              </span>
            )}
            {course.syllabusUrl && (
              <button type="button" onClick={handleDownload} className="flex items-center gap-1.5 transition-colors hover:text-primary-600">
                <FaDownload className="text-ink/40" /> Syllabus
              </button>
            )}
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <ol className="mt-4 space-y-2.5 rounded-2xl bg-gray-50 p-4">
                  {course.modules.map((m, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink/70">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[10px] font-bold text-primary-700">
                        {i + 1}
                      </span>
                      {m.title}
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PRICE + CTA */}
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-gray-100 pt-4">
            <div>
              {isFree ? (
                <>
                  <p className="text-xs text-ink/40">Full access</p>
                  <p className="font-display text-xl font-extrabold text-emerald-600">Free</p>
                </>
              ) : (
                <>
                  {course.discountPrice ? (
                    <p className="text-xs text-ink/40 line-through">{formatRs(course.price)}</p>
                  ) : (
                    <p className="text-xs text-ink/40">Course fee</p>
                  )}
                  <p className="font-display text-xl font-extrabold text-ink">{formatRs(finalPrice)}</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={detailsHref}
                className="hidden rounded-full border border-gray-200 px-4 py-2.5 text-xs font-bold text-ink/70 transition-colors hover:border-primary-300 hover:text-primary-600 sm:inline-flex"
              >
                Details
              </Link>
              <button
                onClick={handleEnrollClick}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-all ${
                  isFree
                    ? "bg-emerald-600 shadow-emerald-600/25 hover:bg-emerald-700"
                    : "bg-primary-600 shadow-primary-600/25 hover:bg-primary-700 hover:shadow-primary-600/40"
                }`}
              >
                {isFree ? "Start free" : "Enroll"} <FaArrowRight size={10} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {enrollOpen && <EnrollmentModal course={course} onClose={() => setEnrollOpen(false)} />}
    </>
  );
};

export default CourseCardDetailed;
