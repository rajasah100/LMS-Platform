"use client";

import { motion } from "framer-motion";
import { FaBullseye, FaUsers, FaGraduationCap, FaHeart, FaBriefcase } from "react-icons/fa";
import { useSEO } from "@/hooks/useSEO";
import PageHero from "@/components/PageHero";

const values = [
  { icon: <FaBullseye />, title: "Outcome-first", desc: "Every course is designed backwards from the job you want." },
  { icon: <FaUsers />, title: "Mentor-led", desc: "Learn directly from engineers working at top tech companies." },
  { icon: <FaGraduationCap />, title: "Project-based", desc: "Build a portfolio, not just a certificate." },
];

const About = () => {
  useSEO({
    title: "About Us",
    description: "AchieverPath bridges the gap between finishing a course and landing a job with mentorship, internships, and placement support.",
  });

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaHeart, text: "Our story" }}
        title={
          <>
            Built by learners, <span className="text-primary-600">for learners</span>
          </>
        }
        description="AchieverPath started with a simple idea: the gap between finishing a course and landing a job shouldn't be so wide. We built the missing bridge — structured tracks, real mentorship, guided internships, and dedicated placement support — so every learner has a clear way forward."
        tiles={[
          { icon: FaUsers, label: "Real mentorship", sub: "Learn from industry experts" },
          { icon: FaGraduationCap, label: "Structured tracks", sub: "Clear path, step by step" },
          { icon: FaBriefcase, label: "Placement support", sub: "From course to career" },
        ]}
      />
      <div className="container-x">
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ y: -6, rotateX: 6, rotateY: -4 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              style={{ transformPerspective: 1000 }}
              className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-2xl text-primary-600">
                {v.icon}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
