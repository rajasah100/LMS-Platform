"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaRoute, FaLaptopCode, FaUserFriends, FaCalendarCheck, FaRocket, FaCertificate, FaChartLine, FaComments } from "react-icons/fa";
import api from "../api/client";

const ICONS = {
  route: FaRoute,
  code: FaLaptopCode,
  users: FaUserFriends,
  calendar: FaCalendarCheck,
  rocket: FaRocket,
  certificate: FaCertificate,
  chart: FaChartLine,
  chat: FaComments,
};

// Each band is a shade darker than the one before, so the page reads as
// moving "further along the journey" as you scroll.
const PANEL_SHADES = ["bg-primary-600", "bg-primary-700", "bg-primary-800", "bg-primary-900"];

// One full-width band: "Step N: title", description and highlights on the
// left, image on the right. Bands are sticky, so each one slides up over
// the previous step as you scroll.
const StepBand = ({ step, index }) => {
  const StepIcon = ICONS[step.icon] || FaRoute;

  return (
    <div
      className={`sticky top-[var(--header-h)] text-white ${PANEL_SHADES[index % PANEL_SHADES.length]}`}
      style={{ zIndex: index + 1 }}
    >
      <div className="container-x grid items-start gap-10 py-14 md:grid-cols-2 md:py-16 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="max-w-lg font-display text-3xl font-medium leading-tight sm:text-4xl">
            Step {index + 1}: {step.title}
          </h3>
          <p className="mt-8 max-w-lg text-base font-medium text-white/90 sm:mt-12 sm:text-lg">{step.description}</p>
          {step.highlights?.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-y-3 text-base font-medium sm:text-lg">
              {step.highlights.map((h, i) => (
                <li key={h} className={i === 0 ? "pr-6" : "border-l border-white/60 px-6"}>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="md:justify-self-end"
        >
          {step.image ? (
            <img
              src={step.image}
              alt={step.title}
              className="aspect-[23/10] w-full max-w-xl object-cover shadow-xl"
            />
          ) : (
            <span className="flex aspect-[23/10] w-full max-w-xl items-center justify-center bg-white/10 text-7xl">
              <StepIcon />
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const TrainingProcessSection = () => {
  const [steps, setSteps] = useState([]);

  useEffect(() => {
    api.get("/training-steps").then((r) => setSteps(r.data)).catch(() => {});
  }, []);

  if (steps.length === 0) return null;

  return (
    <section className="bg-white pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: -22 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        style={{ transformPerspective: 800 }}
        className="container-x text-center"
      >
        <h2 className="text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[42px]">
          How AchieverPath Supports <span className="text-primary-600">You Every Step of the Way</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink/60 sm:text-base">
          Your learning journey is unique, and we're with you from your first counselling call to your first job.
        </p>
      </motion.div>

      <div className="relative mt-12">
        {steps.map((s, i) => (
          <StepBand key={s._id} step={s} index={i} />
        ))}
      </div>
    </section>
  );
};

export default TrainingProcessSection;
