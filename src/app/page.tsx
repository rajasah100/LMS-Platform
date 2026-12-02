"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CountUp from "react-countup";
import { FaArrowRight, FaUsers, FaStar, FaBriefcase, FaThumbsUp } from "react-icons/fa";
import api from "@/api/client";
import CourseCardDetailed from "@/components/CourseCardDetailed";
import { SkeletonCardGrid } from "@/components/Skeletons";
import CourseStatsSection from "@/components/CourseStatsSection";
import HeroCarousel from "@/components/HeroCarousel";
import TrainingProcessSection from "@/components/TrainingProcessSection";
import MentorsSection from "@/components/MentorsSection";
import SkillsSection from "@/components/SkillsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CommunitiesSection from "@/components/CommunitiesSection";
import FAQPreviewSection from "@/components/FAQPreviewSection";
import HomeLiveClasses from "@/components/HomeLiveClasses";
import HomeFreeCourses from "@/components/HomeFreeCourses";
import HomeProjectsSection from "@/components/HomeProjectsSection";
import HomeLibraryTeaser from "@/components/HomeLibraryTeaser";
import Reveal3D from "@/components/motion/Reveal3D";
import { useSEO } from "@/hooks/useSEO";

const Home = () => {
  useSEO({
    title: "Launch Your Tech Career",
    description: "Mentor-led, project-based courses in DSA, Machine Learning, Generative AI and Cybersecurity — with real internships and placement support.",
  });
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [siteStats, setSiteStats] = useState(null);

  useEffect(() => {
    api
      .get("/courses?featured=true")
      .then((r) => setCourses(r.data))
      .catch(() => {})
      .finally(() => setCoursesLoading(false));
  }, []);

  useEffect(() => {
    api.get("/site-stats").then((r) => setSiteStats(r.data)).catch(() => {});
  }, []);

  const stats = siteStats && [
    { label: "Students Trained", value: siteStats.studentsTrained, suffix: "+", icon: FaUsers },
    { label: "Placement Rate Within 3 Months", value: siteStats.placementRate, suffix: "%", icon: FaStar },
    { label: "Qualified Industry Mentors", value: siteStats.qualifiedMentors, suffix: "+", icon: FaBriefcase },
    { label: "Hiring Partners Worldwide", value: siteStats.hiringPartners, suffix: "+", icon: FaThumbsUp },
  ];

  return (
    <div>
      {/* HERO — auto-sliding image carousel */}
      <HeroCarousel />

      {/* PARTNER LOGOS */}
      <CommunitiesSection />

      {/* STATS */}
      <section className="pb-6">
        <div className="container-x">
          <Reveal3D className="grid grid-cols-2 gap-6 rounded-3xl bg-gray-50 p-8 sm:grid-cols-4 sm:gap-4">
            {!stats &&
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex animate-pulse items-center gap-3">
                  <span className="h-11 w-11 shrink-0 rounded-xl bg-gray-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-6 w-16 rounded bg-gray-200" />
                    <div className="h-3 w-24 rounded bg-gray-100" />
                  </div>
                </div>
              ))}
            {stats?.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-lg text-white">
                  <s.icon />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                    <CountUp end={s.value} duration={2} enableScrollSpy scrollSpyOnce separator="," />
                    {s.suffix}
                  </p>
                  <p className="text-xs font-semibold text-ink/50">{s.label}</p>
                </div>
              </div>
            ))}
          </Reveal3D>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-16">
        <div className="container-x">
          <Reveal3D className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">
                Explore our in-demand courses
              </p>
              <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
                Find your path to a{" "}
                <span className="text-primary-600">
                  future-proof career
                </span>
              </h2>
            </div>
            <Link href="/courses" className="text-sm font-bold text-primary-600 hover:underline">
              View all courses →
            </Link>
          </Reveal3D>

          {coursesLoading ? (
            <div className="mt-12">
              <SkeletonCardGrid count={3} />
            </div>
          ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {courses.length === 0 && (
                <p className="text-sm text-ink/40">No featured courses yet — add some from the admin dashboard.</p>
              )}
              {/* Full rows only (3 or 6) so the grid never ends half-empty; the rest are on /courses. */}
              {courses.slice(0, courses.length >= 6 ? 6 : 3).map((c, i) => (
                <CourseCardDetailed key={c._id} course={c} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FREE COURSES (hidden when there are none) */}
      <HomeFreeCourses />

      {/* COURSE STATUS HIGHLIGHTS */}
      <CourseStatsSection />

      {/* NEXT LIVE CLASSES (hidden when none are scheduled) */}
      <HomeLiveClasses />

      {/* TRAINING PROCESS */}
      <TrainingProcessSection />

      <MentorsSection />

      {/* STUDENT PROJECTS */}
      <HomeProjectsSection />

      <TestimonialsSection />

      <SkillsSection />

      {/* FREE LIBRARY (hidden until it has books) */}
      <HomeLibraryTeaser />

      <FAQPreviewSection />

      {/* CTA */}
      <section className="py-20">
        <div className="container-x">
          <Reveal3D className="rounded-3xl bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-14 text-center shadow-xl sm:px-16">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Ready to start your journey with AchieverPath?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/80">
              Book a free 1:1 counseling session and get a personalized learning roadmap.
            </p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105">
              Book Free Consultation <FaArrowRight />
            </Link>
          </Reveal3D>
        </div>
      </section>
    </div>
  );
};

export default Home;
