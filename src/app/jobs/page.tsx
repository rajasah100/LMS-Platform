"use client";

import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaMapMarkerAlt, FaTimes, FaBriefcase, FaLaptopCode, FaHandshake } from "react-icons/fa";
import api from "@/api/client";
import PageHero from "@/components/PageHero";
import JobCard, { JOB_TYPES } from "@/components/JobCard";
import { SkeletonList } from "@/components/Skeletons";
import { useSEO } from "@/hooks/useSEO";

const Jobs = () => {
  useSEO({ title: "Job Board", description: "Openings from AchieverPath's hiring partners." });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [location, setLocation] = useState("All");

  useEffect(() => {
    api.get("/jobs").then((r) => setJobs(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const locations = useMemo(() => [...new Set(jobs.map((j) => j.location).filter(Boolean))].sort(), [jobs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter(
      (j) =>
        (type === "All" || j.type === type) &&
        (location === "All" || j.location === location) &&
        (!q || [j.title, j.company, j.description].some((f) => f?.toLowerCase().includes(q)))
    );
  }, [jobs, search, type, location]);

  const hasFilters = search || type !== "All" || location !== "All";
  const clearFilters = () => {
    setSearch("");
    setType("All");
    setLocation("All");
  };

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaBriefcase, text: "Job Board" }}
        title={
          <>
            Openings from our <span className="text-primary-600">hiring partners</span>
          </>
        }
        description="Internships and full-time roles from companies that hire AchieverPath learners."
        tiles={
          jobs.length >= 3
            ? jobs.slice(0, 3).map((j) => ({
                key: j._id,
                icon: j.type === "Internship" ? FaLaptopCode : FaBriefcase,
                label: j.title,
                sub: `${j.company} · ${j.type || "Full-time"}`,
              }))
            : [
                { icon: FaBriefcase, label: "Full-time roles", sub: "From hiring partners" },
                { icon: FaLaptopCode, label: "Internships", sub: "Paid & guided" },
                { icon: FaHandshake, label: "Hiring partners", sub: "Companies that hire our learners" },
              ]
        }
      />
      <div className="container-x max-w-4xl">
        {/* Filters */}
        <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by role, company or keyword"
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-primary-500"
              />
            </div>
            <div className="relative sm:w-56">
              <FaMapMarkerAlt className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Filter by location"
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary-500"
              >
                <option value="All">All locations</option>
                {locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["All", ...JOB_TYPES].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  type === t ? "bg-primary-600 text-white" : "bg-primary-50 text-primary-700 hover:bg-primary-100"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {!loading && (
          <div className="mt-6 flex items-center justify-between text-sm">
            <p className="font-semibold text-ink/60">
              {filtered.length} {filtered.length === 1 ? "opening" : "openings"}
            </p>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 font-semibold text-primary-600 hover:underline">
                <FaTimes size={11} /> Clear filters
              </button>
            )}
          </div>
        )}

        <div className="mt-4 space-y-4">
          {loading && <SkeletonList count={3} />}
          {!loading && jobs.length === 0 && (
            <p className="py-10 text-center text-sm text-ink/40">No openings posted right now — check back soon.</p>
          )}
          {!loading && jobs.length > 0 && filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-ink/40">No jobs match your filters.</p>
          )}
          {filtered.map((j, i) => (
            <JobCard key={j._id} job={j} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
