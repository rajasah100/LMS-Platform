"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/client";
import TestimonialCard from "./TestimonialCard";

// Auto-scrolling alumni testimonial marquee, pauses on hover.
const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    api.get("/testimonials").then((r) => setTestimonials(r.data)).catch(() => {});
  }, []);

  if (testimonials.length === 0) return null;

  const track = [...testimonials, ...testimonials];

  return (
    <section className="overflow-hidden bg-gradient-to-b from-primary-50/60 via-white to-white py-16 sm:py-20">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20, rotateX: -22 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          style={{ transformPerspective: 800 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">
            Real words from real learners
          </p>
          <h2 className="mt-1 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
            What Our{" "}
            <span className="text-primary-600">Students Say</span>{" "}
            🎓
          </h2>
          <p className="mt-3 text-sm text-ink/60">Real feedback from real people who transformed their careers.</p>
        </motion.div>
      </div>

      <div
        className="relative mt-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div
          className="flex w-max gap-6 animate-marquee px-6"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {track.map((t, i) => (
            <div key={`${t._id}-${i}`} className="w-80 shrink-0 sm:w-96">
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-ink/40">Auto-scrolling · Hover to pause</p>
    </section>
  );
};

export default TestimonialsSection;