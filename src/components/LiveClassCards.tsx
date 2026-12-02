"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaVideo, FaClock, FaUserTie, FaExternalLinkAlt, FaLock, FaCalendarPlus, FaYoutube, FaGoogle, FaLink,
} from "react-icons/fa";

// Shared live-class UI for the course page and My Learning: a big
// "next class" spotlight with a ticking countdown, and compact cards.

const PLATFORM = {
  Zoom: { icon: FaVideo, color: "text-[#2D8CFF]" },
  "Google Meet": { icon: FaGoogle, color: "text-[#00897B]" },
  "YouTube Live": { icon: FaYoutube, color: "text-red-500" },
  Other: { icon: FaLink, color: "text-ink/50" },
};

export const PlatformBadge = ({ platform, light = false }) => {
  const p = PLATFORM[platform] || PLATFORM.Other;
  return (
    <span className={`inline-flex items-center gap-1.5 ${light ? "text-white/85" : "text-ink/60"}`}>
      <p.icon className={light ? "text-white" : p.color} /> {platform || "Online"}
    </span>
  );
};

// Re-renders every `ms` so countdowns and "starts in" labels stay current.
export const useNow = (ms = 1000) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
};

const fmtTime = (d) => new Date(d).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const endOf = (c) => new Date(new Date(c.scheduledAt).getTime() + (c.durationMinutes || 60) * 60000);

// Live/ended is recomputed on the client so a page left open flips to
// "LIVE NOW" at the right moment without a reload.
export const statusAt = (c, now) => {
  const start = new Date(c.scheduledAt).getTime();
  if (now < start) return "upcoming";
  if (now < endOf(c).getTime()) return "live";
  return "ended";
};

const startsIn = (c, now) => {
  const mins = Math.round((new Date(c.scheduledAt).getTime() - now) / 60000);
  if (mins < 60) return `Starts in ${Math.max(mins, 1)} min`;
  const h = Math.round(mins / 60);
  if (h < 24) return `Starts in ${h} ${h === 1 ? "hour" : "hours"}`;
  const days = Math.round(h / 24);
  return days === 1 ? "Tomorrow" : `In ${days} days`;
};

// Google Calendar "add event" link.
export const calendarUrl = (c) => {
  const f = (d) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${c.title} — AchieverPath`,
    dates: `${f(c.scheduledAt)}/${f(endOf(c))}`,
    details: `${c.course?.title ? `${c.course.title}\n` : ""}${c.description || ""}${c.meetingLink ? `\nJoin: ${c.meetingLink}` : ""}`,
    location: c.meetingLink || c.platform || "Online",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const Countdown = ({ to, now }) => {
  const diff = Math.max(0, new Date(to).getTime() - now);
  const parts = [
    { label: "days", value: Math.floor(diff / 86400000) },
    { label: "hrs", value: Math.floor((diff / 3600000) % 24) },
    { label: "min", value: Math.floor((diff / 60000) % 60) },
    { label: "sec", value: Math.floor((diff / 1000) % 60) },
  ];
  return (
    <div className="flex gap-2 sm:gap-3">
      {parts.map((p) => (
        <div key={p.label} className="w-14 rounded-2xl bg-white/10 py-2 text-center ring-1 ring-white/15 backdrop-blur-sm sm:w-16">
          <motion.p
            key={p.value}
            initial={{ y: -6, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="font-display text-2xl font-black tabular-nums leading-none sm:text-3xl"
          >
            {String(p.value).padStart(2, "0")}
          </motion.p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/60">{p.label}</p>
        </div>
      ))}
    </div>
  );
};

// The next (or currently live) class, big and prominent.
export const NextClassSpotlight = ({ c, now, onLockedClick = null, showCourse = true }) => {
  const live = statusAt(c, now) === "live";
  const start = new Date(c.scheduledAt);
  const canJoin = !c.locked && c.meetingLink;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-xl sm:p-8 ${
        live ? "bg-gradient-to-br from-red-500 to-rose-700" : "bg-gradient-to-br from-primary-600 to-primary-900"
      }`}
    >
      <motion.span
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-2xl"
      />
      <span className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-black/15 blur-2xl" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          {live ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-black tracking-wide text-red-600">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
              </span>
              LIVE NOW
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white/90">
              <FaVideo /> Next live class
            </span>
          )}
          <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{c.title}</h3>
          {showCourse && c.course?.title && <p className="mt-1 text-sm text-white/75">{c.course.title}</p>}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/85">
            <span className="flex items-center gap-2">
              <FaClock className="text-white/60" />
              {start.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · {fmtTime(start)} – {fmtTime(endOf(c))}
            </span>
            <PlatformBadge platform={c.platform} light />
            {c.mentorName && (
              <span className="flex items-center gap-2">
                <FaUserTie className="text-white/60" /> {c.mentorName}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-4 lg:items-end">
          {!live && <Countdown to={c.scheduledAt} now={now} />}
          <div className="flex flex-wrap gap-2.5">
            {canJoin ? (
              <a
                href={c.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full bg-white font-bold shadow-lg transition-transform hover:scale-105 ${
                  live ? "px-7 py-3.5 text-base text-red-600" : "px-5 py-2.5 text-sm text-primary-700"
                }`}
              >
                {live ? "Join now" : "Join link"} <FaExternalLinkAlt size={11} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onLockedClick || undefined}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-700 shadow-lg transition-transform hover:scale-105"
              >
                <FaLock size={11} /> Enroll to join
              </button>
            )}
            {!live && (
              <a
                href={calendarUrl(c.locked ? { ...c, meetingLink: null } : c)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10"
              >
                <FaCalendarPlus /> Add to calendar
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Compact card for the rest of the schedule.
export const LiveClassCard = ({ c, now, index = 0, onLockedClick = null, showCourse = true }) => {
  const status = statusAt(c, now);
  const live = status === "live";
  const d = new Date(c.scheduledAt);
  const canJoin = !c.locked && c.meetingLink;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index, 6) * 0.06, duration: 0.45 }}
      className={`group flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center ${
        live ? "border-red-200 ring-2 ring-red-100" : "border-gray-100"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div
          className={`flex w-16 shrink-0 flex-col items-center rounded-2xl py-2 transition-colors ${
            live ? "bg-red-500 text-white" : "bg-primary-50 text-primary-700 group-hover:bg-primary-600 group-hover:text-white"
          }`}
        >
          <span className="text-[11px] font-bold uppercase">{d.toLocaleString("en-US", { month: "short" })}</span>
          <span className="font-display text-2xl font-black leading-none">{d.getDate()}</span>
          <span className="mt-0.5 text-[10px] font-semibold opacity-75">{d.toLocaleString("en-US", { weekday: "short" })}</span>
        </div>
        <div className="min-w-0">
          {live ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> LIVE NOW
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-ink/60">{startsIn(c, now)}</span>
          )}
          <p className="mt-1.5 truncate font-display text-base font-bold text-ink">{c.title}</p>
          {showCourse && c.course?.title && <p className="truncate text-xs text-ink/50">{c.course.title}</p>}
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-ink/55">
            <span className="flex items-center gap-1.5">
              <FaClock className="text-ink/30" /> {fmtTime(d)} – {fmtTime(endOf(c))}
            </span>
            <PlatformBadge platform={c.platform} />
            {c.mentorName && (
              <span className="flex items-center gap-1.5">
                <FaUserTie className="text-ink/30" /> {c.mentorName}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
        {canJoin ? (
          <a
            href={c.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white transition-colors ${
              live ? "bg-red-500 hover:bg-red-600" : "bg-primary-600 hover:bg-primary-700"
            }`}
          >
            {live ? "Join now" : "Join"} <FaExternalLinkAlt size={9} />
          </a>
        ) : (
          <button
            type="button"
            onClick={onLockedClick || undefined}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-ink/60 transition-colors hover:border-primary-400 hover:text-primary-600"
          >
            <FaLock size={9} /> Enroll to join
          </button>
        )}
        {!live && (
          <a
            href={calendarUrl(c.locked ? { ...c, meetingLink: null } : c)}
            target="_blank"
            rel="noopener noreferrer"
            title="Add to Google Calendar"
            className="inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-ink/50 transition-colors hover:bg-primary-50 hover:text-primary-700"
          >
            <FaCalendarPlus /> <span className="sm:hidden lg:inline">Calendar</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};
