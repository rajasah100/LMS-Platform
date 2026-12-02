"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGraduationCap, FaArrowRight, FaCheckCircle, FaLinkedinIn, FaFacebookF, FaSyncAlt, FaBuilding,
} from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];
const MAX_ON_HOME = 4;

// Header band + spinning ring colors, cycled per card.
const THEMES = [
  { band: "from-primary-500 to-primary-800", ring: "conic-gradient(from 0deg, #b07a52, #f3d2b3, #6b4226, #b07a52)" },
  { band: "from-indigo-500 to-indigo-800", ring: "conic-gradient(from 0deg, #6366f1, #c7d2fe, #3730a3, #6366f1)" },
  { band: "from-teal-500 to-cyan-800", ring: "conic-gradient(from 0deg, #14b8a6, #99f6e4, #155e75, #14b8a6)" },
  { band: "from-amber-400 to-orange-700", ring: "conic-gradient(from 0deg, #f59e0b, #fde68a, #c2410c, #f59e0b)" },
];

// "Role, Organization" → role + organization.
const splitTitle = (title = "") => {
  const i = title.lastIndexOf(",");
  return i === -1 ? { role: title, org: "" } : { role: title.slice(0, i), org: title.slice(i + 1).trim() };
};

// Flip card: front = photo, name, role, company; back = highlights + links.
// Flips on mouse hover, or on tap for touch screens.
const MentorFlipCard = ({ mentor, index }) => {
  const [flipped, setFlipped] = useState(false);
  const lastPointer = useRef("mouse");
  const theme = THEMES[index % THEMES.length];
  const { role, org } = splitTitle(mentor.title);
  const achievements = (mentor.achievements || []).slice(0, 4);
  const socials = [
    mentor.linkedin && { href: mentor.linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
    mentor.facebook && { href: mentor.facebook, icon: FaFacebookF, label: "Facebook" },
  ].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: EASE }}
      className="h-[420px] [perspective:1400px]"
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
      onClick={() => lastPointer.current !== "mouse" && setFlipped((f) => !f)}
    >
      <div
        className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm [backface-visibility:hidden]">
          <div className={`relative h-28 shrink-0 overflow-hidden bg-gradient-to-br ${theme.band}`}>
            <span className={`absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/15 transition-transform duration-700 ${flipped ? "scale-125" : ""}`} />
            <span className="absolute -bottom-10 left-6 h-24 w-24 rounded-full bg-black/10" />
            <span className="absolute right-10 top-6 h-3 w-3 rounded-full bg-white/40" />
            {mentor.offersFreeSession && (
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-600 shadow">
                ● Free session
              </span>
            )}
          </div>

          {/* photo with spinning gradient ring */}
          <div className="relative mx-auto -mt-16 h-32 w-32">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full"
              style={{ background: theme.ring }}
            />
            <span className="absolute inset-[5px] rounded-full bg-white" />
            <img src={mentor.photo} alt={mentor.name} className="absolute inset-[9px] h-[calc(100%-18px)] w-[calc(100%-18px)] rounded-full object-cover" />
          </div>

          <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-4 text-center">
            <h3 className="font-display text-lg font-extrabold leading-snug text-ink">{mentor.name}</h3>
            <p className="mt-1 text-sm leading-snug text-ink/60">{role}</p>
            {org && (
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">
                <FaBuilding size={10} /> {org}
              </span>
            )}
            {mentor.education && (
              <p className="mt-3 flex items-start justify-center gap-1.5 text-xs leading-snug text-ink/50">
                <FaGraduationCap className="mt-0.5 shrink-0 text-ink/40" /> {mentor.education}
              </p>
            )}
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-semibold text-ink/35">
              <FaSyncAlt size={9} />
              <span className="hidden md:inline">Hover to see highlights</span>
              <span className="md:hidden">Tap to see highlights</span>
            </span>
          </div>
        </div>

        {/* BACK */}
        <div
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] ${theme.band}`}
        >
          <span className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
          <span className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-black/10" />

          <div className="relative flex items-center gap-3">
            <img src={mentor.photo} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-white/70" />
            <div className="min-w-0">
              <p className="truncate font-display font-bold">{mentor.name}</p>
              <p className="truncate text-xs text-white/75">{org || role}</p>
            </div>
          </div>

          <p className="relative mt-5 text-[11px] font-bold uppercase tracking-widest text-white/60">Highlights</p>
          {achievements.length > 0 ? (
            <ul className="relative mt-3 space-y-2.5">
              {achievements.map((a, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm leading-snug text-white/95 transition-all duration-500"
                  style={{
                    opacity: flipped ? 1 : 0,
                    transform: flipped ? "translateX(0)" : "translateX(12px)",
                    transitionDelay: flipped ? `${300 + i * 80}ms` : "0ms",
                  }}
                >
                  <FaCheckCircle className="mt-0.5 shrink-0 text-white" />
                  {a}
                </li>
              ))}
            </ul>
          ) : (
            <p className="relative mt-3 text-sm text-white/80">{mentor.description || mentor.education}</p>
          )}

          <div className="relative mt-auto flex items-center gap-2 pt-5">
            <Link
              href={`/mentors/${mentor._id}`}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-bold text-ink shadow-lg transition-transform hover:scale-[1.03]"
            >
              View profile <FaArrowRight size={11} />
            </Link>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${mentor.name} on ${s.label}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm text-white ring-1 ring-white/30 transition-colors hover:bg-white hover:text-ink"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Homepage mentors: a fixed grid of the first few mentors, each a flip card,
// with a link to the full team page.
const MentorsSection = () => {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    api.get("/mentors").then((r) => setMentors(r.data)).catch(() => {});
  }, []);

  if (mentors.length === 0) return null;

  const shown = mentors.slice(0, MAX_ON_HOME);

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <span className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-primary-50 blur-3xl" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">Skill masters, here to level you up!</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
              Meet the <span className="text-primary-600">Masters of Skill-Building</span>
            </h2>
            <p className="mt-3 text-sm text-ink/60 sm:text-base">
              Learn from engineers and researchers who build these systems for a living.
            </p>
          </div>
          <Link href="/mentors" className="text-sm font-bold text-primary-600 hover:underline">
            {mentors.length > MAX_ON_HOME ? `View all ${mentors.length} mentors →` : "View all mentors →"}
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((m, i) => (
            <MentorFlipCard key={m._id} mentor={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MentorsSection;
