"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaBriefcase, FaRegClock, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

export const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];

const TYPE_STYLES = {
  "Full-time": "bg-primary-50 text-primary-700",
  "Part-time": "bg-amber-50 text-amber-700",
  Internship: "bg-emerald-50 text-emerald-700",
  Contract: "bg-violet-50 text-violet-700",
};

export const JobTypeBadge = ({ type }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-bold ${TYPE_STYLES[type] || "bg-gray-100 text-ink/60"}`}>
    {type}
  </span>
);

// "today", "3 days ago", "2 weeks ago"… — then falls back to the date.
export const postedAgo = (date) => {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 7) return `Posted ${days} days ago`;
  if (days < 30) return `Posted ${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  return `Posted ${new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
};

// Jobs have no logo field, so the company's initial stands in for one.
export const CompanyAvatar = ({ company, size = "md" }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 font-display font-extrabold text-white shadow-md ${
      size === "lg" ? "h-16 w-16 text-2xl" : "h-12 w-12 text-lg"
    }`}
  >
    {company?.trim()?.[0]?.toUpperCase() || "?"}
  </span>
);

const JobCard = ({ job, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, rotateX: -22 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    whileHover={{ y: -4, rotateX: 3, scale: 1.005 }}
    viewport={{ once: true }}
    transition={{ delay: (index % 6) * 0.06 }}
    style={{ transformPerspective: 1000 }}
    className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:border-primary-100 hover:shadow-md"
  >
    <div className="flex items-start gap-4">
      <CompanyAvatar company={job.company} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/jobs/${job._id}`} className="font-display text-lg font-bold text-ink group-hover:text-primary-600">
              {job.title}
            </Link>
            <p className="text-sm font-semibold text-ink/60">{job.company}</p>
          </div>
          <JobTypeBadge type={job.type} />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/50">
          <span className="flex items-center gap-1.5"><FaMapMarkerAlt /> {job.location}</span>
          <span className="flex items-center gap-1.5"><FaBriefcase /> {job.type}</span>
          <span className="flex items-center gap-1.5"><FaRegClock /> {postedAgo(job.createdAt)}</span>
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-ink/60">{job.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Link href={`/jobs/${job._id}`} className="flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:underline">
            View details <FaArrowRight size={11} />
          </Link>
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm font-semibold text-ink/50 hover:text-primary-600"
          >
            Apply now <FaExternalLinkAlt size={10} />
          </a>
        </div>
      </div>
    </div>
  </motion.div>
);

export default JobCard;
