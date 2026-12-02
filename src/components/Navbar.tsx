"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import {
  FaUserGraduate,
  FaArrowRight,
  FaCode,
  FaBrain,
  FaRobot,
  FaChartBar,
  FaShieldAlt,
  FaLayerGroup,
  FaFire,
} from "react-icons/fa";
import api from "../api/client";
import { useStudentAuth } from "../context/StudentAuthContext";
import AdBanner from "./AdBanner";

const logo = "/assets/logo.svg";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/jobs", label: "Jobs/Internship" },
  { to: "/projects", label: "Projects" },
  { to: "/library", label: "Library" },
];

const categoryNav = [
  { label: "DSA", icon: FaCode },
  { label: "Machine Learning", icon: FaBrain },
  { label: "Generative AI", icon: FaRobot },
  { label: "Data Science", icon: FaChartBar },
  { label: "Cybersecurity", icon: FaShieldAlt },
  { label: "Full Stack", icon: FaLayerGroup },
];

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors ${
    isActive ? "bg-primary-50 text-primary-700" : "text-ink/70 hover:text-ink"
  }`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [allCourses, setAllCourses] = useState([]);
  const { student } = useStudentAuth();
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keeps --header-h in sync with the header's real rendered height, so every
  // page's top offset (padding-top: var(--header-h) + ...) stays correct
  // regardless of whether the ad banner, subnav wrapping, etc. change its size.
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const setVar = () =>
      document.documentElement.style.setProperty(
        "--header-h",
        `${el.offsetHeight}px`,
      );
    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    api
      .get("/courses")
      .then((r) => setAllCourses(r.data))
      .catch(() => {});
  }, []);

  const coursesByCategory = useMemo(() => {
    const map = {};
    categoryNav.forEach((c) => {
      map[c.label] = allCourses.filter((course) => course.category === c.label);
    });
    return map;
  }, [allCourses]);

  // "Enroll Now": new visitors register first and then land on the course
  // list; logged-in students go straight to the courses.
  const enrollHref = student ? "/courses" : "/signup?next=/courses";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-sm" : "shadow-none"
      }`}
    >
      <AdBanner />

      <nav className="container-x flex items-center justify-between py-3">
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="AchieverPath Logo"
            className="h-16 w-auto object-contain py-1"
          />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={navLinkClass}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {student ? (
            <Link
              href="/my-learning"
              className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink/80 transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                {(student.name || "S").trim().charAt(0).toUpperCase()}
              </span>
              My Learning
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              <FaUserGraduate /> Login
            </Link>
          )}
          <Link href={enrollHref} className="btn-primary">
            Enroll Now
          </Link>
        </div>

        <button
          type="button"
          className="text-2xl text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* CATEGORY SUBNAV — persistent second row, mirrors upGrad's mega-menu bar */}
      <div className="hidden border-t border-gray-100 lg:block">
        <div className="container-x flex items-center gap-10 py-3">
          <Link
            href="/courses"
            className="flex shrink-0 items-center gap-2 border-r border-gray-200 pr-6 text-sm font-bold text-primary-700 transition-colors hover:text-primary-600"
          >
            <FaFire className="text-base text-orange-500" />
            Trending Courses
          </Link>

          <div className="flex flex-1 items-center justify-center gap-10">
          {categoryNav.map((c) => (
            <div
              key={c.label}
              className="relative"
              onMouseEnter={() => setActiveCategory(c.label)}
              onMouseLeave={() =>
                setActiveCategory((cur) => (cur === c.label ? null : cur))
              }
            >
              <Link
                href={`/courses?category=${encodeURIComponent(c.label)}`}
                className={`flex flex-col items-center gap-1 text-xs font-bold transition-colors ${
                  activeCategory === c.label
                    ? "text-primary-600"
                    : "text-ink/60 hover:text-primary-600"
                }`}
              >
                <c.icon className="text-base" />
                {c.label}
              </Link>

              <AnimatePresence>
                {activeCategory === c.label &&
                  coursesByCategory[c.label]?.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, rotateX: -20 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: 8, rotateX: -20 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        transformPerspective: 1200,
                        transformOrigin: "top",
                      }}
                      className="absolute left-1/2 top-full z-50 w-[720px] max-w-[92vw] -translate-x-1/2 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl"
                    >
                      <p className="mb-4 text-xs font-bold uppercase tracking-wide text-ink/40">
                        {c.label} Courses
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        {coursesByCategory[c.label]
                          .slice(0, 6)
                          .map((course) => (
                            <Link
                              key={course._id}
                              href={`/courses/${course.slug}`}
                              className="flex items-start gap-3 rounded-xl p-2 text-left transition-colors hover:bg-primary-50"
                            >
                              <img
                                src={course.thumbnail}
                                alt=""
                                className="h-12 w-12 shrink-0 rounded-lg object-cover"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-ink">
                                  {course.title}
                                </p>
                                <p className="mt-0.5 text-xs text-ink/50">
                                  {course.duration}
                                </p>
                              </div>
                            </Link>
                          ))}
                      </div>
                      <Link
                        href={`/courses?category=${encodeURIComponent(c.label)}`}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:underline"
                      >
                        Explore {c.label} Courses <FaArrowRight size={12} />
                      </Link>
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>
          ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            id="mobile-navigation"
            className="overflow-hidden bg-white shadow-lg lg:hidden"
          >
            <div className="container-x flex flex-col gap-4 py-6">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-base font-semibold text-ink/80"
                >
                  {l.label}
                </NavLink>
              ))}

              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink/40">
                Browse by category
              </p>
              <div className="grid grid-cols-2 gap-3">
                {categoryNav.map((c) => (
                  <Link
                    key={c.label}
                    href={`/courses?category=${encodeURIComponent(c.label)}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl bg-primary-50 px-3 py-2 text-sm font-semibold text-primary-700"
                  >
                    <c.icon className="text-sm" /> {c.label}
                  </Link>
                ))}
              </div>

              <Link
                href={student ? "/my-learning" : "/login"}
                onClick={() => setOpen(false)}
                className="text-base font-semibold text-ink/80"
              >
                {student ? "My Learning" : "Student Login"}
              </Link>
              <Link
                href={enrollHref}
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Enroll Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
