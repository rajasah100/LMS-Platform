"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaQuestionCircle, FaGraduationCap, FaCreditCard, FaComments } from "react-icons/fa";
import api from "@/api/client";
import PageHero from "@/components/PageHero";
import { SkeletonList } from "@/components/Skeletons";
import { useSEO } from "@/hooks/useSEO";

const FAQItem = ({ faq, index = 0 }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotateX: -20 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 8) * 0.05 }}
      whileHover={{ scale: 1.01, rotateX: 2 }}
      style={{ transformPerspective: 700 }}
      className="rounded-xl border border-gray-100 bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-ink"
      >
        {faq.question}
        <motion.span animate={{ rotate: open ? 180 : 0 }}><FaChevronDown className="text-ink/40" /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-4 text-sm text-ink/60">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  useSEO({ title: "FAQ", description: "Answers to common questions about AchieverPath courses, payments, and enrollment." });
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/faqs").then((r) => setFaqs(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaQuestionCircle, text: "Got questions?" }}
        title={
          <>
            Frequently <span className="text-primary-600">asked questions</span>
          </>
        }
        description="Everything you need to know about our courses, payments and enrollment."
        tiles={[
          { icon: FaGraduationCap, label: "Courses", sub: "Levels, duration, certificates" },
          { icon: FaCreditCard, label: "Payments", sub: "eSewa & installments" },
          { icon: FaComments, label: "Support", sub: "We're here to help" },
        ]}
      />
      <div className="container-x max-w-3xl">
        <div className="mt-12 space-y-3">
          {loading && <SkeletonList count={5} />}
          {!loading && faqs.length === 0 && <p className="text-center text-sm text-ink/40">No FAQs added yet.</p>}
          {faqs.map((f, i) => <FAQItem key={f._id} faq={f} index={i} />)}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
