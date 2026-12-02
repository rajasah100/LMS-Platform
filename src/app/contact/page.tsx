"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaComments } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import api from "@/api/client";
import { useSEO } from "@/hooks/useSEO";

const Contact = () => {
  useSEO({
    title: "Contact",
    description: "Get in touch with AchieverPath for course questions, counseling, or partnership inquiries.",
  });
  const [form, setForm] = useState({ name: "", email: "", phone: "", courseInterested: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setForm({ name: "", email: "", phone: "", courseInterested: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaComments, text: "Get in touch" }}
        title={
          <>
            Let's find <span className="text-primary-600">your path</span> with AchieverPath
          </>
        }
        description="Have a question about a course or career path? Send us a message."
        tiles={[
          { icon: FaEnvelope, label: "Email us", sub: "We reply within a day" },
          { icon: FaPhone, label: "Call us", sub: "Talk to a counselor" },
          { icon: FaMapMarkerAlt, label: "Visit us", sub: "Biratnagar, Nepal" },
        ]}
      />
      <div className="container-x">
        <div className="mt-12 grid gap-10 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30, rotateY: 25 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            style={{ transformPerspective: 1000 }}
            className="space-y-5 md:col-span-2"
          >
            {[
              { icon: <FaEnvelope />, label: "Email", value: "hello@achieverpath.com" },
              { icon: <FaPhone />, label: "Phone", value: "+977-98XXXXXXXX" },
              { icon: <FaMapMarkerAlt />, label: "Location", value: "Biratnagar, Nepal" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  {c.icon}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{c.label}</p>
                  <p className="text-sm font-semibold text-ink">{c.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30, rotateY: -25 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            style={{ transformPerspective: 1000 }}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm md:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
              />
              <input
                placeholder="Course interested in"
                value={form.courseInterested}
                onChange={(e) => setForm({ ...form, courseInterested: e.target.value })}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="Your message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary-500"
            />
            <button disabled={submitting} className="btn-primary w-full sm:w-auto">
              {submitting ? "Sending…" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
