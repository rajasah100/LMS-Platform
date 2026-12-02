"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowLeft, FaMapMarkerAlt, FaBriefcase, FaRegClock, FaBuilding, FaExternalLinkAlt } from "react-icons/fa";
import api from "@/api/client";
import JobCard, { CompanyAvatar, JobTypeBadge, postedAgo } from "@/components/JobCard";
import { SkeletonDetail, LoadError } from "@/components/Skeletons";
import NotFound from "@/app/not-found";
import { useSEO } from "@/hooks/useSEO";

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null); // "notFound" | "failed"
  const [moreJobs, setMoreJobs] = useState([]);

  useEffect(() => {
    setJob(null);
    setError(null);
    api
      .get(`/jobs/${id}`)
      .then((r) => setJob(r.data))
      .catch((err) => setError(err.response?.status === 404 ? "notFound" : "failed"));
    api
      .get("/jobs")
      .then((r) => setMoreJobs(r.data.filter((j) => j._id !== id).slice(0, 3)))
      .catch(() => {});
  }, [id]);

  useSEO({
    title: job ? `${job.title} at ${job.company}` : undefined,
    description: job?.description?.slice(0, 160),
  });

  if (error === "notFound") return <NotFound />;
  if (error) return <LoadError />;
  if (!job) return <div className="container-x pt-[var(--header-h)] pb-24"><SkeletonDetail /></div>;

  const postedOn = new Date(job.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const overview = [
    { icon: FaBuilding, label: "Company", value: job.company },
    { icon: FaMapMarkerAlt, label: "Location", value: job.location },
    { icon: FaBriefcase, label: "Job type", value: job.type },
    { icon: FaRegClock, label: "Posted on", value: postedOn },
  ];

  return (
    <div className="pt-[calc(var(--header-h)-17px)] pb-24">
      <div className="bg-primary-50/50 py-12">
        <div className="container-x max-w-5xl">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:underline">
            <FaArrowLeft /> Back to Job Board
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            style={{ transformPerspective: 1000 }}
            className="mt-6 flex flex-wrap items-start gap-5"
          >
            <CompanyAvatar company={job.company} size="lg" />
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{job.title}</h1>
              <p className="mt-1 text-base font-semibold text-ink/60">{job.company}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/60">
                <JobTypeBadge type={job.type} />
                <span className="flex items-center gap-1.5"><FaMapMarkerAlt /> {job.location}</span>
                <span className="flex items-center gap-1.5"><FaRegClock /> {postedAgo(job.createdAt)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-x mt-12 grid max-w-5xl gap-10 md:grid-cols-3">
        <section className="md:col-span-2">
          <h2 className="font-display text-xl font-bold text-ink">About the role</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/70">{job.description}</p>
        </section>

        <aside className="md:sticky md:top-[calc(var(--header-h)+16px)] md:self-start">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
            <a href={job.applyUrl} target="_blank" rel="noreferrer" className="btn-primary w-full">
              Apply Now <FaExternalLinkAlt size={12} />
            </a>
            <p className="mt-2 text-center text-xs text-ink/40">You'll apply on {job.company}'s website.</p>
            <ul className="mt-6 space-y-4">
              {overview.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <Icon />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">{label}</p>
                    <p className="text-sm font-semibold text-ink">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {moreJobs.length > 0 && (
        <div className="container-x mt-16 max-w-5xl">
          <h2 className="font-display text-xl font-bold text-ink">More openings</h2>
          <div className="mt-4 space-y-4">
            {moreJobs.map((j, i) => (
              <JobCard key={j._id} job={j} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
