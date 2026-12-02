"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FaSignOutAlt, FaHeart, FaCopy, FaCertificate, FaChevronDown, FaCheckSquare, FaRegSquare, FaPlayCircle, FaVideo } from "react-icons/fa";
import { LiveClassCard, NextClassSpotlight, statusAt, useNow } from "@/components/LiveClassCards";
import { useStudentAuth } from "@/context/StudentAuthContext";
import api from "@/api/client";
import { SkeletonDetail } from "@/components/Skeletons";
import { generateCertificate } from "@/utils/generateCertificate";
import VideoPlayerModal from "@/components/VideoPlayerModal";
import TiltCard from "@/components/motion/TiltCard";
import Reveal3D from "@/components/motion/Reveal3D";
import { useSEO } from "@/hooks/useSEO";

const EnrolledCourseCard = ({ enrollment, studentName, onProgressChange }) => {
  const [open, setOpen] = useState(false);
  const [playingModule, setPlayingModule] = useState(null);
  const course = enrollment.course;
  const totalModules = course.modules?.length || 0;
  const completed = enrollment.completedModules || [];

  const toggleModule = async (moduleIndex) => {
    const { data } = await api.post(`/students/progress/${course._id}`, { moduleIndex });
    onProgressChange(course._id, data);
  };

  return (
    <TiltCard maxTilt={5} lift={14} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <img src={course.thumbnail} alt="" className="h-32 w-full rounded-lg object-cover" />
      <p className="mt-3 font-display text-sm font-bold text-ink">{course.title}</p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="h-full rounded-full bg-primary-500 transition-all" style={{ width: `${enrollment.progress || 0}%` }} />
      </div>
      <p className="mt-1 text-xs text-ink/40">{enrollment.progress || 0}% complete</p>

      {totalModules > 0 && (
        <>
          <button
            onClick={() => setOpen(!open)}
            className="mt-3 flex w-full items-center justify-between text-xs font-bold text-primary-600"
          >
            Watch lessons & track progress
            <motion.span animate={{ rotate: open ? 180 : 0 }}><FaChevronDown /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <ul className="mt-3 space-y-2">
                  {course.modules.map((m, i) => {
                    const done = completed.includes(i);
                    return (
                      <li key={i} className="flex items-center justify-between gap-2">
                        <button
                          onClick={() => toggleModule(i)}
                          className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs text-ink/70 hover:text-ink"
                        >
                          {done ? <FaCheckSquare className="shrink-0 text-primary-600" /> : <FaRegSquare className="shrink-0 text-ink/30" />}
                          <span className={`truncate ${done ? "text-ink/40 line-through" : ""}`}>{m.title}</span>
                        </button>
                        <button
                          onClick={() => setPlayingModule(m)}
                          aria-label={`Watch ${m.title}`}
                          className="shrink-0 text-primary-500 hover:text-primary-700"
                        >
                          <FaPlayCircle />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {enrollment.progress >= 100 ? (
        <button
          onClick={() => generateCertificate({ studentName, courseTitle: course.title })}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-50 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
        >
          <FaCertificate /> Download Certificate
        </button>
      ) : totalModules === 0 ? (
        <p className="mt-3 text-xs text-ink/30">Module tracking not available for this course yet.</p>
      ) : null}

      {playingModule && (
        <VideoPlayerModal
          videoUrl={playingModule.videoUrl}
          title={playingModule.title}
          onClose={() => setPlayingModule(null)}
        />
      )}
    </TiltCard>
  );
};

const MyLearning = () => {
  useSEO({ title: "My Learning", description: "Your enrolled courses, progress, and wishlist on AchieverPath." });
  const { student, loading, logout, refresh } = useStudentAuth();
  const router = useRouter();
  const [localCourses, setLocalCourses] = useState([]);
  const [liveClasses, setLiveClasses] = useState([]);
  const now = useNow(1000);
  const upcomingClasses = liveClasses.filter((c) => statusAt(c, now) !== "ended");

  useEffect(() => {
    if (!loading && !student) router.push("/login");
  }, [student, loading, router]);

  useEffect(() => {
    if (student?.enrolledCourses) setLocalCourses(student.enrolledCourses);
  }, [student]);

  useEffect(() => {
    if (!student?.enrolledCourses?.length) return;
    Promise.all(
      student.enrolledCourses
        .filter((e) => e.course)
        .map((e) => api.get("/live-classes", { params: { courseId: e.course._id } }).then((r) => r.data))
    )
      .then((results) => {
        const all = results.flat().filter((c) => c.status !== "ended");
        all.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
        setLiveClasses(all);
      })
      .catch(() => {});
  }, [student]);

  const copyReferral = async () => {
    const link = `${window.location.origin}/signup?ref=${student.referralCode}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(link);
        toast.success("Referral link copied!");
        return;
      }
    } catch {
      // Fall through to the user-visible error below.
    }
    toast.error("Clipboard access is unavailable in this browser.");
  };

  const removeFromWishlist = async (courseId) => {
    await api.post(`/students/wishlist/${courseId}`);
    toast.success("Removed from wishlist");
    refresh();
  };

  const handleProgressChange = (courseId, { progress, completedModules }) => {
    setLocalCourses((prev) =>
      prev.map((e) => (e.course._id === courseId ? { ...e, progress, completedModules } : e))
    );
    if (progress >= 100) toast.success("Course complete! Your certificate is ready.");
  };

  if (loading || !student)
    return (
      <div className="container-x pt-[calc(var(--header-h)-17px)] pb-24">
        <SkeletonDetail />
      </div>
    );

  return (
    <div className="pt-[calc(var(--header-h)-17px)] pb-24">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">Welcome back, {student.name.split(" ")[0]}!</h1>
            <p className="mt-1 text-sm text-ink/50">Here's where you left off.</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-sm font-semibold text-ink/60 hover:text-red-600">
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Referral card */}
        <Reveal3D className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 p-6 text-white">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-white/70">Your referral code</p>
            <p className="mt-1 text-2xl font-extrabold">{student.referralCode}</p>
            <p className="mt-1 text-sm text-white/70">
              Share your link — when a friend completes their first paid enrollment, you get a 15% off coupon.
            </p>
          </div>
          <button
            onClick={copyReferral}
            className="flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/25"
          >
            <FaCopy /> Copy Link
          </button>
        </Reveal3D>

        {/* Live classes */}
        {upcomingClasses.length > 0 && (
          <section className="mt-10">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <FaVideo className="text-primary-600" /> Upcoming Live Classes
              </h2>
              <span className="text-xs font-semibold text-ink/40">{upcomingClasses.length} scheduled</span>
            </div>
            <div className="mt-4">
              <NextClassSpotlight c={upcomingClasses[0]} now={now} />
            </div>
            {upcomingClasses.length > 1 && (
              <div className="mt-4 space-y-3">
                {upcomingClasses.slice(1).map((c, i) => (
                  <LiveClassCard key={c._id} c={c} now={now} index={i} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Enrolled courses */}
        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-ink">My Courses</h2>
          {localCourses.length === 0 && (
            <p className="mt-3 text-sm text-ink/40">
              You haven't enrolled in any course yet. <Link href="/courses" className="font-semibold text-primary-600">Browse courses →</Link>
            </p>
          )}
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {localCourses.map((e) => e.course && (
              <EnrolledCourseCard
                key={e.course._id}
                enrollment={e}
                studentName={student.name}
                onProgressChange={handleProgressChange}
              />
            ))}
          </div>
        </section>

        {/* Wishlist */}
        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-ink">Wishlist</h2>
          {student.wishlist?.length === 0 && <p className="mt-3 text-sm text-ink/40">No saved courses yet.</p>}
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {student.wishlist?.map((c) => (
              <TiltCard key={c._id} maxTilt={4} lift={10} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <img src={c.thumbnail} alt="" className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <Link href={`/courses/${c.slug}`} className="truncate text-sm font-bold text-ink hover:text-primary-600">
                    {c.title}
                  </Link>
                </div>
                <button onClick={() => removeFromWishlist(c._id)} className="text-red-400 hover:text-red-600">
                  <FaHeart />
                </button>
              </TiltCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MyLearning;
