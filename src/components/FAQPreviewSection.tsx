"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaPlus, FaComments, FaArrowRight } from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];

// Homepage FAQ teaser: heading + "still have questions?" card on the left,
// an accordion of the first few questions (first one open) on the right.
const FAQPreviewSection = () => {
  const [faqs, setFaqs] = useState([]);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    api
      .get("/faqs")
      .then((r) => {
        const first = r.data.slice(0, 5);
        setFaqs(first);
        setOpenId(first[0]?._id ?? null);
      })
      .catch(() => {});
  }, []);

  if (faqs.length === 0) return null;

  return (
    <section className="bg-primary-50/30 py-24">
      <div className="container-x grid gap-12 lg:grid-cols-5 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:col-span-2"
        >
          <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">
            Dive into the coolest corner of learning
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
            FAQs: Your <span className="text-primary-600">Burning Questions Answered!</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/60 sm:text-base">
            Quick answers about our courses, payments and enrollment.
          </p>

          <div className="mt-8 rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 text-white shadow-lg">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-lg">
              <FaComments />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold">Still have questions?</h3>
            <p className="mt-1 text-sm text-white/75">Talk to our team — we usually reply within a day.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary-700 transition-transform hover:scale-105"
              >
                Contact us <FaArrowRight size={10} />
              </Link>
              <Link href="/faq" className="inline-flex items-center rounded-full px-4 py-2 text-xs font-bold text-white ring-1 ring-white/40 hover:bg-white/10">
                View all FAQs
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3 lg:col-span-3">
          {faqs.map((f, i) => {
            const open = openId === f._id;
            return (
              <motion.div
                key={f._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: EASE }}
                className={`overflow-hidden rounded-2xl border bg-white transition-shadow ${
                  open ? "border-primary-200 shadow-md" : "border-gray-100 hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpenId(open ? null : f._id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      open ? "bg-primary-600 text-white" : "bg-primary-50 text-primary-700"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-sm font-bold text-ink sm:text-base">{f.question}</span>
                  <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-primary-600">
                    <FaPlus size={12} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <p className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed text-ink/60">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQPreviewSection;
