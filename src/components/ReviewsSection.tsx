"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import api from "../api/client";
import { useStudentAuth } from "../context/StudentAuthContext";
import { SkeletonList } from "./Skeletons";

const ReviewsSection = ({ courseId }) => {
  const { student } = useStudentAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () =>
    api
      .get(`/reviews/course/${courseId}`)
      .then((r) => setReviews(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, [courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/reviews", { courseId, rating, comment });
      toast.success("Review posted — thanks for sharing!");
      setComment("");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post review");
    } finally {
      setSubmitting(false);
    }
  };

  const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const isEnrolled = student?.enrolledCourses?.some((e) => (e.course?._id || e.course) === courseId);

  return (
    <section>
      <div className="flex items-center gap-3">
        <h2 className="font-display text-xl font-bold text-ink">Student Reviews</h2>
        {avg && (
          <span className="flex items-center gap-1 text-sm font-bold text-accent-500">
            <FaStar /> {avg} ({reviews.length})
          </span>
        )}
      </div>

      <div className="mt-4 space-y-4">
        {reviews.map((r) => (
          <motion.div
            key={r._id}
            initial={{ opacity: 0, y: 16, rotateX: -20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            style={{ transformPerspective: 700 }}
            className="rounded-xl border border-gray-100 p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink">{r.name}</p>
              <div className="flex text-accent-400">
                {Array.from({ length: r.rating }).map((_, i) => <FaStar key={i} size={12} />)}
              </div>
            </div>
            <p className="mt-2 text-sm text-ink/60">{r.comment}</p>
          </motion.div>
        ))}
        {loading && <SkeletonList count={2} />}
        {!loading && reviews.length === 0 && <p className="text-sm text-ink/40">No reviews yet — be the first!</p>}
      </div>

      {isEnrolled ? (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-bold text-ink">Leave a review</p>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)}>
                <FaStar className={n <= rating ? "text-accent-400" : "text-ink/15"} />
              </button>
            ))}
          </div>
          <textarea
            required
            rows={3}
            placeholder="Share your experience with this course…"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="mt-3 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-primary-500"
          />
          <button disabled={submitting} className="btn-primary mt-3">
            {submitting ? "Posting…" : "Post Review"}
          </button>
        </form>
      ) : student ? (
        <p className="mt-4 text-sm text-ink/50">Only students enrolled in this course can leave a review.</p>
      ) : (
        <p className="mt-4 text-sm text-ink/50">
          <a href="/login" className="font-semibold text-primary-600">Log in</a> to leave a review.
        </p>
      )}
    </section>
  );
};

export default ReviewsSection;