"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  FaTimes, FaUser, FaBook, FaGraduationCap, FaCalendarAlt,
  FaCheckCircle, FaClock, FaUserTie, FaCertificate,
} from "react-icons/fa";
import { useRouter } from "next/navigation";
import api from "../api/client";
import { useStudentAuth } from "../context/StudentAuthContext";

const educationOptions = ["High School", "Bachelor's Degree", "Master's Degree", "PhD", "Other"];
const experienceOptions = ["Complete Beginner", "Some Experience", "Intermediate", "Advanced"];
const scheduleOptions = ["Weekday Mornings", "Weekday Evenings", "Weekends", "Flexible"];
const paymentOptions = ["Full Payment", "2 Installments", "3 Installments", "EMI (via partner)"];

const EnrollmentModal = ({ course, onClose }) => {
  const { student, refresh } = useStudentAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: student?.name || "",
    phone: "",
    email: student?.email || "",
    city: "",
    education: "",
    experience: "",
    profession: "",
    schedule: "",
    paymentPlan: "",
    goals: "",
    couponCode: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [coupon, setCoupon] = useState(null);
  const [couponChecking, setCouponChecking] = useState(false);
  const [couponError, setCouponError] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const basePrice = course.discountPrice || course.price;
  const finalPrice = coupon
    ? coupon.discountType === "percent"
      ? Math.round(basePrice - (basePrice * coupon.discountValue) / 100)
      : Math.max(0, basePrice - coupon.discountValue)
    : basePrice;
  const isFree = finalPrice <= 0;

  const applyCoupon = async () => {
    if (!form.couponCode.trim()) return;
    setCouponChecking(true);
    setCouponError("");
    try {
      const { data } = await api.post("/coupons/validate", { code: form.couponCode });
      setCoupon(data);
      toast.success(`Coupon applied: ${data.discountType === "percent" ? `${data.discountValue}% off` : `Rs ${data.discountValue} off`}`);
    } catch (err) {
      setCoupon(null);
      setCouponError(err.response?.data?.message || "Invalid coupon");
    } finally {
      setCouponChecking(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/contact/enroll", { ...form, courseId: course._id, couponCode: coupon ? form.couponCode : undefined });

      if (isFree) {
        // Free courses are confirmed instantly by the server — reload the
        // student's courses and send them straight to My Learning.
        if (data.autoApproved) {
          toast.success("You're enrolled! Start learning now.");
          await refresh?.().catch(() => {});
          onClose();
          router.push("/my-learning");
        } else {
          toast.success("Registration submitted! You'll get access once our team approves it.");
          onClose();
        }
        return;
      }

      const { data: pay } = await api.post("/payment/initiate", { enrollmentId: data.enrollment._id });

      // Build and auto-submit a hidden form to redirect to eSewa's payment page.
      const esewaForm = document.createElement("form");
      esewaForm.method = "POST";
      esewaForm.action = pay.esewaUrl;
      Object.entries(pay.fields).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = String(value);
        esewaForm.appendChild(input);
      });
      document.body.appendChild(esewaForm);
      esewaForm.submit();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
      setSubmitting(false);
    }
  };

  // Portal to <body> so the fixed overlay covers the viewport even when the
  // modal is opened from inside a transformed parent (e.g. a tilted card).
  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 py-10 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97, rotateX: -12 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, y: 20, scale: 0.97, rotateX: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{ transformPerspective: 1400 }}
          className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink/40 hover:bg-gray-100 hover:text-ink"
          >
            <FaTimes />
          </button>

          <div className="max-h-[85vh] overflow-y-auto p-8">
            <div className="text-center">
              <h2 className="font-display text-2xl font-extrabold text-primary-700 sm:text-3xl">
                Start Your {course.category} Journey
              </h2>
              <p className="mt-2 text-sm text-ink/60">
                Join learners building real skills with mentor-led, project-based courses.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-8">
              {/* Personal Information */}
              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <FaUser className="text-primary-600" /> Personal Information
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Full Name</label>
                    <input
                      required
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={set("name")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Phone Number</label>
                    <input
                      required
                      placeholder="+977 98XXXXXXXX"
                      value={form.phone}
                      onChange={set("phone")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="your.email@example.com"
                      value={form.email}
                      onChange={set("email")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">City</label>
                    <input
                      placeholder="Enter your city"
                      value={form.city}
                      onChange={set("city")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              </section>

              {/* Course Selection */}
              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <FaBook className="text-primary-600" /> Course Selection
                </h3>
                <div className="mt-4">
                  <label className="mb-1 block text-xs font-semibold text-ink/60">Selected Course</label>
                  <select
                    disabled
                    value={course.title}
                    className="w-full cursor-not-allowed rounded-full border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-ink/70 outline-none"
                  >
                    <option>{course.title}</option>
                  </select>
                </div>
              </section>

              {/* Background Information */}
              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <FaGraduationCap className="text-primary-600" /> Background Information
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Education Background</label>
                    <select
                      value={form.education}
                      onChange={set("education")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                      <option value="">Select education level</option>
                      {educationOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Programming Experience</label>
                    <select
                      value={form.experience}
                      onChange={set("experience")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                      <option value="">Select experience level</option>
                      {experienceOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Current Profession</label>
                    <input
                      placeholder="e.g., Software Engineer, Student, Data Analyst"
                      value={form.profession}
                      onChange={set("profession")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              </section>

              {/* Schedule & Payment */}
              <section>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <FaCalendarAlt className="text-primary-600" /> Schedule & Payment
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Preferred Schedule</label>
                    <select
                      value={form.schedule}
                      onChange={set("schedule")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                      <option value="">Select schedule</option>
                      {scheduleOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Payment Plan</label>
                    <select
                      value={form.paymentPlan}
                      onChange={set("paymentPlan")}
                      className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    >
                      <option value="">Select payment plan</option>
                      {paymentOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Learning Goals & Expectations</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your career goals and what you hope to achieve with this course…"
                      value={form.goals}
                      onChange={set("goals")}
                      className="w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              </section>

              {/* Coupon + price summary */}
              <section>
                {!isFree && (
                  <>
                    <label className="mb-1 block text-xs font-semibold text-ink/60">Coupon Code (optional)</label>
                    <div className="flex gap-2">
                      <input
                        placeholder="Enter coupon code"
                        value={form.couponCode}
                        onChange={(e) => {
                          set("couponCode")(e);
                          setCoupon(null);
                          setCouponError("");
                        }}
                        className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                      />
                      <button
                        type="button"
                        onClick={applyCoupon}
                        disabled={couponChecking}
                        className="shrink-0 rounded-full border-2 border-primary-200 px-5 text-sm font-bold text-primary-700 hover:border-primary-400"
                      >
                        {couponChecking ? "Checking…" : "Apply"}
                      </button>
                    </div>
                    {couponError && <p className="mt-1 text-xs font-semibold text-red-500">{couponError}</p>}
                  </>
                )}

                <div className="mt-4 flex items-baseline justify-between rounded-xl bg-gray-100 px-4 py-3">
                  <span className="text-sm font-semibold text-ink/60">Total</span>
                  <span className="flex items-baseline gap-2">
                    {coupon && !isFree && <span className="text-sm text-ink/40 line-through">Rs {basePrice}</span>}
                    <span className="font-display text-xl font-extrabold text-primary-700">
                      {isFree ? "Free" : `Rs ${finalPrice}`}
                    </span>
                  </span>
                </div>
              </section>

              {/* What you get */}
              <div className="rounded-2xl bg-primary-50/60 p-5">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <FaCheckCircle className="text-primary-600" /> What You Get:
                </p>
                <div className="mt-3 grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
                  <span className="flex items-center gap-2"><FaClock className="text-primary-500" /> Live interactive sessions</span>
                  <span className="flex items-center gap-2"><FaUserTie className="text-primary-500" /> Industry mentors</span>
                  <span className="flex items-center gap-2"><FaBook className="text-primary-500" /> Project-based learning</span>
                  <span className="flex items-center gap-2"><FaCertificate className="text-primary-500" /> Industry certification</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-full border-2 border-gray-200 py-3 text-sm font-bold text-ink transition-colors hover:border-ink/20"
                >
                  Cancel
                </button>
                <button
                  disabled={submitting}
                  className="flex-1 rounded-full bg-gradient-to-r from-primary-600 to-primary-500 py-3 text-sm font-bold text-white shadow-lg shadow-primary-600/25 transition-opacity hover:opacity-90"
                >
                  {submitting ? "Submitting…" : isFree ? "Enroll for Free" : "Proceed to Payment"}
                </button>
              </div>
              <p className="text-center text-xs text-ink/40">
                {isFree
                  ? "This course is free — you get instant access, and it's added to your My Learning dashboard to track progress."
                  : "After payment, our team reviews and approves each registration — you'll get access to the video lectures and an email as soon as that happens."}
              </p>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

export default EnrollmentModal;