"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useStudentAuth } from "@/context/StudentAuthContext";

const StudentLoginContent = () => {
  const { login } = useStudentAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  // Same ?next= handling as the signup page — same-site paths only.
  const next = searchParams.get("next");
  const redirectTo = next && next.startsWith("/") && !next.startsWith("//") ? next : "/my-learning";
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      router.push(redirectTo);
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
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
        <h1 className="font-display text-xl font-bold text-ink">Student Login</h1>
        <p className="mt-1 text-sm text-ink/50">Access your enrolled courses and progress.</p>
        <div className="mt-6 space-y-4">
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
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
          {loading ? "Signing in…" : "Sign In"}
        </button>
        <p className="mt-4 text-center text-sm text-ink/50">
          New here?{" "}
          <Link href={next ? `/signup?next=${encodeURIComponent(redirectTo)}` : "/signup"} className="font-semibold text-primary-600">
            Create an account
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

// useSearchParams needs a Suspense boundary in the App Router.
const StudentLogin = () => (
  <Suspense fallback={null}>
    <StudentLoginContent />
  </Suspense>
);

export default StudentLogin;
