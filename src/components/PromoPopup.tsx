"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { FaTimes, FaCopy, FaArrowRight, FaGift } from "react-icons/fa";
import api, { safeStorage } from "../api/client";

const SESSION_KEY = "sw_promo_shown";
const SHOW_DELAY_MS = 1200;

const PromoPopup = () => {
  const [coupon, setCoupon] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (safeStorage.getItem(SESSION_KEY, "session")) return;

    api
      .get("/coupons/active")
      .then((r) => {
        if (!r.data) return;
        setCoupon(r.data);
        const t = setTimeout(() => {
          setOpen(true);
          safeStorage.setItem(SESSION_KEY, "1", "session");
        }, SHOW_DELAY_MS);
        return () => clearTimeout(t);
      })
      .catch(() => {});
  }, []);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(coupon.code);
        toast.success("Coupon code copied!");
        return;
      }
    } catch {
      // Fall through to a friendly error toast below.
    }
    toast.error("Clipboard access is unavailable in this browser.");
  };

  if (!coupon) return null;

  const discountLabel =
    coupon.discountType === "percent" ? `${coupon.discountValue}% OFF` : `Rs ${coupon.discountValue} OFF`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95, rotateX: -25 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, rotateX: 15 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ transformPerspective: 1200 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            >
              <FaTimes />
            </button>

            <div className="relative overflow-hidden bg-primary-600 px-8 pb-10 pt-12 text-center text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-white/10" />

              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-2xl">
                <FaGift />
              </span>
              <h2 className="relative mt-4 font-display text-2xl font-extrabold">Limited Time Offer</h2>
              <p className="relative mt-1 text-4xl font-black tracking-tight">{discountLabel}</p>
              <p className="relative mt-2 text-sm text-white/80">on your first course enrollment</p>
            </div>

            <div className="p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wide text-ink/40">Use code at checkout</p>
              <button
                onClick={handleCopy}
                className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl border-2 border-dashed border-primary-300 bg-primary-50 px-4 py-3 text-lg font-black tracking-widest text-primary-700"
              >
                {coupon.code}
                <FaCopy className="text-sm text-primary-500" />
              </button>

              <Link
                href="/courses"
                onClick={() => setOpen(false)}
                className="btn-primary mt-5 w-full justify-center"
              >
                Enroll Now <FaArrowRight size={12} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PromoPopup;
