"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGraduationCap, FaArrowLeft, FaFacebookF, FaLinkedinIn, FaTwitter, FaGlobe, FaEnvelope, FaArrowRight,
  FaBuilding, FaBriefcase, FaBookOpen, FaCheckCircle, FaStar, FaGift, FaUserTie,
} from "react-icons/fa";
import api from "@/api/client";
import { SkeletonDetail, LoadError } from "@/components/Skeletons";
import NotFound from "@/app/not-found";
import { useSEO } from "@/hooks/useSEO";

const EASE = [0.22, 1, 0.36, 1];

// "Role, Organization" → role + organization.
const splitTitle = (title = "") => {
  const i = title.lastIndexOf(",");
  return i === -1 ? { role: title, org: "" } : { role: title.slice(0, i), org: title.slice(i + 1).trim() };
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6, ease: EASE, delay },
});

const SectionTitle = ({ icon: Icon, children }) => (
  <h2 className="flex items-center gap-3 font-display text-xl font-extrabold text-ink">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-sm text-primary-600">
      <Icon />
    </span>
    {children}
  </h2>
);

const MentorDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [mentor, setMentor] = useState(null);
  const [error, setError] = useState(null); // "notFound" | "failed"
  const [courses, setCourses] = useState([]);
  const [others, setOthers] = useState([]);

  useEffect(() => {
    setMentor(null);
    api
      .get(`/mentors/${id}`)
      .then((r) => setMentor(r.data))
      .catch((err) => setError(err.response?.status === 404 ? "notFound" : "failed"));
  }, [id]);

  useEffect(() => {
    if (!mentor) return;
    api
      .get("/courses")
      .then((r) => {
        const taught = r.data.filter(
          (c) => c.instructor?.name?.trim().toLowerCase() === mentor.name.trim().toLowerCase()
        );
        setCourses(taught);
      })
      .catch(() => {});
    api
      .get("/mentors")
      .then((r) => setOthers(r.data.filter((m) => m._id !== mentor._id).slice(0, 3)))
      .catch(() => {});
  }, [mentor]);

  useSEO({
    title: mentor?.name,
    description: mentor?.title,
    image: mentor?.photo,
  });

  if (error === "notFound") return <NotFound />;
  if (error) return <LoadError />;
  if (!mentor) return <div className="container-x pt-[var(--header-h)] pb-24"><SkeletonDetail /></div>;

  const { role, org } = splitTitle(mentor.title);
  const firstName = mentor.name.replace(/^(Er\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, "").split(" ")[0];

  // Without a written bio, introduce the mentor from the facts we have.
  const about =
    mentor.description ||
    `${mentor.name} is a ${role}${org ? ` at ${org}` : ""}${mentor.education ? `, with a ${mentor.education}` : ""}. ` +
      `${firstName} mentors AchieverPath learners through live sessions, code reviews and real-world projects.`;

  const socialLinks = [
    mentor.linkedin && { href: mentor.linkedin, icon: FaLinkedinIn, label: "LinkedIn" },
    mentor.facebook && { href: mentor.facebook, icon: FaFacebookF, label: "Facebook" },
    mentor.twitter && { href: mentor.twitter, icon: FaTwitter, label: "Twitter" },
    mentor.website && { href: mentor.website, icon: FaGlobe, label: "Website" },
    mentor.email && { href: `mailto:${mentor.email}`, icon: FaEnvelope, label: "Email" },
  ].filter(Boolean);

  const facts = [
    org && { icon: FaBuilding, label: "Company", value: org },
    role && { icon: FaBriefcase, label: "Role", value: role },
    mentor.education && { icon: FaGraduationCap, label: "Education", value: mentor.education },
    courses.length > 0 && { icon: FaBookOpen, label: "Courses", value: `${courses.length} on AchieverPath` },
  ].filter(Boolean);

  return (
    <div className="pt-[var(--header-h)] pb-24">
      {/* BANNER */}
      <section className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 sm:h-56">
        <motion.span
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-10 -top-16 h-72 w-72 rounded-full bg-white/10 blur-2xl"
        />
        <span className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-black/15 blur-2xl" />
        <span className="absolute right-1/3 top-10 h-4 w-4 rounded-full bg-white/30" />
        <span className="absolute right-1/4 top-24 h-2 w-2 rounded-full bg-white/40" />
        <div className="container-x relative pt-6">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
          >
            <FaArrowLeft size={11} /> All mentors
          </Link>
        </div>
      </section>

      <div className="container-x">
        {/* PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative -mt-24 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8"
        >
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:text-left">
            <div className="relative -mt-20 h-40 w-40 shrink-0 md:-mt-24 md:h-44 md:w-44">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 0deg, #b07a52, #f3d2b3, #6b4226, #b07a52)" }}
              />
              <span className="absolute inset-[6px] rounded-full bg-white" />
              <img
                src={mentor.photo}
                alt={mentor.name}
                className="absolute inset-[11px] h-[calc(100%-22px)] w-[calc(100%-22px)] rounded-full object-cover"
              />
              {mentor.offersFreeSession && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                  ● Free session
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-700">
                <FaUserTie /> AchieverPath mentor
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">{mentor.name}</h1>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="text-base text-ink/70">{role}</span>
                {org && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
                    <FaBuilding size={10} /> {org}
                  </span>
                )}
              </div>
              {mentor.education && (
                <p className="mt-3 flex items-center justify-center gap-2 text-sm text-ink/55 md:justify-start">
                  <FaGraduationCap className="text-primary-600" /> {mentor.education}
                </p>
              )}
            </div>

            <div className="flex shrink-0 flex-col items-center gap-3 md:items-end">
              <Link href="/contact" className="btn-primary">
                Book a free session <FaArrowRight size={12} />
              </Link>
              {socialLinks.length > 0 && (
                <div className="flex gap-2">
                  {socialLinks.map(({ href, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${mentor.name} on ${label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-sm text-primary-600 transition-all hover:-translate-y-0.5 hover:bg-primary-600 hover:text-white"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* BODY */}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <motion.section {...fadeUp()} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <SectionTitle icon={FaUserTie}>About {firstName}</SectionTitle>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink/70 sm:text-base">{about}</p>
            </motion.section>

            {mentor.achievements?.length > 0 && (
              <motion.section {...fadeUp(0.05)} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <SectionTitle icon={FaStar}>Highlights</SectionTitle>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {mentor.achievements.map((a, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.07, duration: 0.45, ease: EASE }}
                      className="group flex items-start gap-3 rounded-2xl border border-gray-100 bg-gray-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white hover:shadow-md"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                        <FaCheckCircle size={13} />
                      </span>
                      <p className="pt-1 text-sm font-medium leading-snug text-ink/80">{a}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {courses.length > 0 && (
              <motion.section {...fadeUp(0.1)} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <SectionTitle icon={FaBookOpen}>Courses taught by {firstName}</SectionTitle>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {courses.map((c) => (
                    <Link
                      key={c._id}
                      href={`/courses/${c.slug}`}
                      className="group overflow-hidden rounded-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="h-32 overflow-hidden">
                        <img src={c.thumbnail} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div className="p-4">
                        <span className="text-[11px] font-bold text-primary-600">{c.category}</span>
                        <p className="mt-1 font-display text-sm font-bold text-ink group-hover:text-primary-600">{c.title}</p>
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-ink/50">
                          View course <FaArrowRight size={9} className="transition-transform group-hover:translate-x-1" />
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
              {facts.length > 0 && (
                <motion.div {...fadeUp(0.1)} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-widest text-ink/40">Quick facts</p>
                  <ul className="mt-4 space-y-4">
                    {facts.map((f) => (
                      <li key={f.label} className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-sm text-primary-600">
                          <f.icon />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">{f.label}</p>
                          <p className="text-sm font-semibold leading-snug text-ink">{f.value}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              <motion.div
                {...fadeUp(0.2)}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-900 p-6 text-white shadow-lg"
              >
                <span className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-lg">
                  <FaGift />
                </span>
                <h3 className="relative mt-4 font-display text-lg font-bold leading-snug">Learn directly from {firstName}</h3>
                <p className="relative mt-1.5 text-sm text-white/75">
                  Book a free 1:1 counselling session and get a personalised learning roadmap.
                </p>
                <Link
                  href="/contact"
                  className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-bold text-primary-700 transition-transform hover:scale-[1.03]"
                >
                  Book free session <FaArrowRight size={11} />
                </Link>
              </motion.div>
            </div>
          </aside>
        </div>

        {/* OTHER MENTORS */}
        {others.length > 0 && (
          <motion.section {...fadeUp()} className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Meet other <span className="text-primary-600">mentors</span>
              </h2>
              <Link href="/mentors" className="text-sm font-bold text-primary-600 hover:underline">
                View all →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {others.map((m, i) => {
                const t = splitTitle(m.title);
                return (
                  <motion.div key={m._id} {...fadeUp(i * 0.08)}>
                    <Link
                      href={`/mentors/${m._id}`}
                      className="group flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-100 hover:shadow-xl"
                    >
                      <img
                        src={m.photo}
                        alt={m.name}
                        className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-primary-50 transition-all group-hover:ring-primary-200"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display font-bold text-ink group-hover:text-primary-600">{m.name}</p>
                        <p className="truncate text-xs text-ink/55">{t.role}</p>
                        {t.org && <p className="truncate text-xs font-semibold text-ink/70">{t.org}</p>}
                      </div>
                      <FaArrowRight size={12} className="shrink-0 text-ink/25 transition-all group-hover:translate-x-1 group-hover:text-primary-600" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default MentorDetail;
