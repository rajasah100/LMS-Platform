"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useStudentAuth } from "@/context/StudentAuthContext";

const StudentSignupContent = () => {
  const { register } = useStudentAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  // Where to go after signing up (e.g. ?next=/courses from "Enroll Now").
  // Only same-site paths are allowed, so the link can't redirect off-site.
  const next = searchParams.get("next");
  const redirectTo = next && next.startsWith("/") && !next.startsWith("//") ? next : "/my-learning";
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...form, referredBy: searchParams.get("ref") || undefined });
      toast.success("Account created! Welcome to AchieverPath.");
      router.push(redirectTo);
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-50/40 px-4 pt-[calc(var(--header-h)-49px)]">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30, rotateX: -25 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="font-display text-xl font-bold text-ink">Create Your Account</h1>
        <p className="mt-1 text-sm text-ink/50">Track your courses, progress, and certificates.</p>
        {searchParams.get("ref") && (
          <p className="mt-2 rounded-lg bg-primary-50 px-3 py-2 text-xs font-semibold text-primary-700">
            Referral code applied: {searchParams.get("ref")}
          </p>
        )}
        <div className="mt-6 space-y-4">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
          />
          <input
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
          />
        </div>
        <button disabled={loading} className="btn-primary mt-6 w-full">
          {loading ? "Creating account…" : "Sign Up"}
        </button>
        <p className="mt-4 text-center text-sm text-ink/50">
          Already have an account?{" "}
          <Link href={next ? `/login?next=${encodeURIComponent(redirectTo)}` : "/login"} className="font-semibold text-primary-600">
            Sign in
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

const StudentSignup = () => (
  <Suspense fallback={null}>
    <StudentSignupContent />
  </Suspense>
);

export default StudentSignup;
