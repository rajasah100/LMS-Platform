"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaTimesCircle } from "react-icons/fa";

const PaymentFailure = () => (
  <div className="flex min-h-screen items-center justify-center bg-primary-50/40 px-4">
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -30 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      style={{ transformPerspective: 1200 }}
      className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl"
    >
      <FaTimesCircle className="mx-auto text-5xl text-red-500" />
      <h1 className="mt-4 font-display text-xl font-bold text-ink">Payment Cancelled or Failed</h1>
      <p className="mt-2 text-sm text-ink/60">
        No amount was charged. You can try again anytime from the course page.
      </p>
      <Link href="/courses" className="btn-primary mt-6 inline-flex">Back to Courses</Link>
    </motion.div>
  </div>
);

export default PaymentFailure;
