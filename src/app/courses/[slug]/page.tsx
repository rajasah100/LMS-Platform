"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaClock, FaLayerGroup, FaStar, FaCheckCircle, FaHeart, FaRegHeart, FaLock, FaPlayCircle, FaFilePdf } from "react-icons/fa";
import api from "@/api/client";
import EnrollmentModal from "@/components/EnrollmentModal";
import ReviewsSection from "@/components/ReviewsSection";
import VideoPlayerModal from "@/components/VideoPlayerModal";
import LiveClassesSection from "@/components/LiveClassesSection";
import { SkeletonDetail, LoadError } from "@/components/Skeletons";
import NotFound from "@/app/not-found";
import { useStudentAuth } from "@/context/StudentAuthContext";
import { useSEO } from "@/hooks/useSEO";

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { student, refresh } = useStudentAuth();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState(null); // "notFound" | "failed"
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [playingModule, setPlayingModule] = useState(null);

  useEffect(() => {
    api
      .get(`/courses/${slug}`)
      .then((r) => setCourse(r.data))
      .catch((err) => setError(err.response?.status === 404 ? "notFound" : "failed"));
  }, [slug]);

  useSEO({
    title: course?.title,
    description: course?.shortDescription,
    image: course?.thumbnail,
  });

  const isWishlisted = student?.wishlist?.some((c) => (c._id || c) === course?._id);

  const toggleWishlist = async () => {
    if (!student) {
      toast("Log in to save courses to your wishlist.");
      return;
    }
    await api.post(`/students/wishlist/${course._id}`);
    toast.success(isWishlisted ? "Removed from wishlist" : "Saved to wishlist");
    refresh();
  };

  const handleEnrollClick = () => {
    if (!student) {
      toast("Please log in to enroll in a course.");
      router.push("/login");
      return;
    }
    setEnrollOpen(true);
  };

  if (error === "notFound") return <NotFound />;
  if (error) return <LoadError />;
  if (!course) return <div className="container-x pt-[var(--header-h)] pb-24"><SkeletonDetail /></div>;

  const isFreeCourse = (course.discountPrice ?? course.price) <= 0;

  return (
    <div className="pt-[calc(var(--header-h)-17px)] pb-24">
      <div className="bg-primary-50/50 py-14">
        <div className="container-x grid gap-10 md:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 24, rotateX: -20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} style={{ transformPerspective: 1000 }} className="md:col-span-2">
            <span className="section-eyebrow">{course.category}</span>
            <div className="mt-4 flex items-start justify-between gap-4">
              <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{course.title}</h1>
              <button
                onClick={toggleWishlist}
                aria-label="Toggle wishlist"
                className="mt-1 shrink-0 text-2xl text-red-400 hover:scale-110 transition-transform"
              >
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>
            <p className="mt-4 text-ink/60">{course.shortDescription}</p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm text-ink/60">
              <span className="flex items-center gap-2"><FaClock /> {course.duration}</span>
              <span className="flex items-center gap-2"><FaLayerGroup /> {course.level}</span>
              <span className="flex items-center gap-2 text-accent-500"><FaStar /> {course.rating} rating</span>
            </div>
          </motion.div>
          <img src={course.thumbnail} alt={course.title} className="h-full w-full rounded-2xl object-cover shadow-lg" />
        </div>
      </div>

      <div className="container-x mt-14 grid gap-12 md:grid-cols-3">
        <div className="space-y-10 md:col-span-2">
          <section>
            <h2 className="font-display text-xl font-bold text-ink">About this course</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/70">{course.description}</p>
          </section>

          {course.perks?.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink">What you'll get</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {course.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-ink/70">
                    <FaCheckCircle className="text-primary-500" /> {p}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.modules?.length > 0 && (
            <section>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink">Modules</h2>
                <span className="text-xs font-semibold text-primary-600">
                  {isFreeCourse ? "All lessons free" : "First 3 free to preview"}
                </span>
              </div>
              <ol className="mt-4 space-y-3">
                {course.modules.map((m, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm text-ink/70">{m.title}</span>
                          {m.preview && (
                            <span className="shrink-0 rounded-full bg-accent-400/20 px-2 py-0.5 text-[10px] font-bold text-accent-600">
                              Free Preview
                            </span>
                          )}
                        </div>
                        {m.subtitle && <p className="truncate text-xs text-ink/45">{m.subtitle}</p>}
                      </div>
                    </div>
                    {m.locked ? (
                      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold text-ink/40">
                        <FaLock /> Locked
                      </span>
                    ) : (
                      <button
                        onClick={() => setPlayingModule(m)}
                        className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-600 transition-all hover:scale-105 hover:bg-primary-600 hover:text-white active:scale-95"
                      >
                        <FaPlayCircle /> Watch
                      </button>
                    )}
                  </li>
                ))}
              </ol>
              {course.modules.some((m) => m.locked) && (
                <button onClick={handleEnrollClick} className="mt-4 text-sm font-bold text-primary-600 hover:underline">
                  Enroll to unlock all modules →
                </button>
              )}
            </section>
          )}

          {course.curriculum?.length > 0 && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink">Curriculum</h2>
              <div className="mt-4 space-y-3">
                {course.curriculum.map((c, i) => (
                  <div key={i} className="rounded-xl border border-gray-100 p-4">
                    <p className="font-display text-sm font-bold text-primary-700">{c.week}</p>
                    <p className="mt-1 text-sm text-ink/60">{c.topics?.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <LiveClassesSection courseId={course._id} onLockedClick={handleEnrollClick} />

          <ReviewsSection courseId={course._id} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, rotateY: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
          whileHover={{ rotateY: -4, rotateX: 2 }}
          viewport={{ once: true }}
          style={{ transformPerspective: 1200 }}
          className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-lg"
        >
          <div className="flex items-baseline gap-2">
            {isFreeCourse ? (
              <span className="font-display text-3xl font-extrabold text-emerald-600">Free</span>
            ) : course.discountPrice ? (
              <>
                <span className="font-display text-3xl font-extrabold text-primary-700">Rs {course.discountPrice}</span>
                <span className="text-sm text-ink/40 line-through">Rs {course.price}</span>
              </>
            ) : (
              <span className="font-display text-3xl font-extrabold text-primary-700">Rs {course.price}</span>
            )}
          </div>
          <p className="mt-1 text-xs text-ink/50">
            {isFreeCourse ? "Every lesson unlocked · No payment needed" : "One-time payment · Lifetime access"}
          </p>

          <button onClick={handleEnrollClick} className="btn-primary mt-6 w-full">
            {isFreeCourse ? "Enroll for free" : "Start Your Journey"}
          </button>

          {course.syllabusUrl && (
            <a href={course.syllabusUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-3 w-full">
              <FaFilePdf /> View Syllabus
            </a>
          )}
        </motion.div>
      </div>

      {enrollOpen && <EnrollmentModal course={course} onClose={() => setEnrollOpen(false)} />}
      {playingModule && (
        <VideoPlayerModal
          videoUrl={playingModule.videoUrl}
          title={playingModule.title}
          onClose={() => setPlayingModule(null)}
        />
      )}
    </div>
  );
};

export default CourseDetail;
