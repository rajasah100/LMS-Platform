"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCheckCircle, FaExclamationTriangle, FaSpinner } from "react-icons/fa";
import api from "@/api/client";

// eSewa redirects here with a base64-encoded `data` query param containing
// the transaction details, which we decode and then re-verify against
// eSewa's status-check API via the backend.
const PaymentSuccessContent = () => {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState("checking"); // checking | completed | failed
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const encoded = searchParams.get("data");
    if (!encoded) {
      setStatus("failed");
      return;
    }
    try {
      const decoded = JSON.parse(atob(encoded));
      setDetails(decoded);
      api
        .get("/payment/verify", {
          params: { transaction_uuid: decoded.transaction_uuid, amount: decoded.total_amount },
        })
        .then((r) => setStatus(r.data.status === "COMPLETE" ? "completed" : "failed"))
        .catch(() => setStatus("failed"));
    } catch {
      setStatus("failed");
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-50/40 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: -30 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        style={{ transformPerspective: 1200 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl"
      >
        {status === "checking" && (
          <>
            <FaSpinner className="mx-auto animate-spin text-4xl text-primary-500" />
            <h1 className="mt-4 font-display text-xl font-bold text-ink">Confirming your payment…</h1>
            <p className="mt-2 text-sm text-ink/60">Please wait while we verify your transaction with eSewa.</p>
          </>
        )}

        {status === "completed" && (
          <>
            <FaCheckCircle className="mx-auto text-5xl text-emerald-500" />
            <h1 className="mt-4 font-display text-xl font-bold text-ink">Payment Successful!</h1>
            <p className="mt-2 text-sm text-ink/60">
              Your enrollment is now pending approval. Our team will review it and grant you access to the
              course's video lectures shortly — you'll get an email as soon as that happens.
            </p>
            {details && (
              <p className="mt-4 text-xs text-ink/40">
                Transaction ID: {details.transaction_uuid} · Rs {details.total_amount}
              </p>
            )}
            <Link href="/courses" className="btn-primary mt-6 inline-flex">Browse more courses</Link>
          </>
        )}

        {status === "failed" && (
          <>
            <FaExclamationTriangle className="mx-auto text-5xl text-amber-500" />
            <h1 className="mt-4 font-display text-xl font-bold text-ink">We couldn't confirm this payment</h1>
            <p className="mt-2 text-sm text-ink/60">
              If money was deducted, don't worry — contact us and we'll sort it out right away.
            </p>
            <Link href="/contact" className="btn-primary mt-6 inline-flex">Contact Support</Link>
          </>
        )}
      </motion.div>
    </div>
  );
};

const PaymentSuccess = () => (
  <Suspense fallback={null}>
    <PaymentSuccessContent />
  </Suspense>
);

export default PaymentSuccess;
