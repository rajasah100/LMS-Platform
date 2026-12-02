"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaDiscord, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
  FaArrowUp, FaChevronRight, FaBell,
} from "react-icons/fa";
import NewsletterForm from "./NewsletterForm";
import api from "../api/client";

const DEFAULT_SETTINGS = {
  facebook: "#",
  instagram: "#",
  linkedin: "#",
  youtube: "#",
  discord: "#",
  contactPhone: "+977-9800000000",
  contactAddress: "Biratnagar, Koshi, Nepal",
  contactEmail: "hello@achieverpath.com",
};

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/courses", label: "All courses" },
      { href: "/courses?free=1", label: "Free courses" },
      { href: "/library", label: "Free library" },
      { href: "/projects", label: "Student projects" },
      { href: "/jobs", label: "Jobs & internships" },
    ],
  },
  {
    title: "Popular tracks",
    links: ["DSA", "Machine Learning", "Generative AI", "Data Science", "Cybersecurity", "Full Stack"].map((t) => ({
      href: `/courses?category=${encodeURIComponent(t)}`,
      label: t,
    })),
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/mentors", label: "Mentors" },
      { href: "/alumni", label: "Success stories" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/faq", label: "FAQs" },
      { href: "/login", label: "Student login" },
      { href: "/my-learning", label: "My learning" },
      { href: "/signup", label: "Create account" },
    ],
  },
];

const SOCIALS = [
  { key: "facebook", icon: FaFacebookF, label: "Facebook" },
  { key: "instagram", icon: FaInstagram, label: "Instagram" },
  { key: "linkedin", icon: FaLinkedinIn, label: "LinkedIn" },
  { key: "youtube", icon: FaYoutube, label: "YouTube" },
  { key: "discord", icon: FaDiscord, label: "Discord" },
];

// A real link (not empty or a "#" placeholder from the admin settings).
const isRealLink = (url) => typeof url === "string" && url.trim() !== "" && url.trim() !== "#";

const FooterLink = ({ href, children }) => (
  <Link href={href} className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-white">
    <FaChevronRight
      size={8}
      className="-ml-3.5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100"
    />
    <span>{children}</span>
  </Link>
);

const Footer = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    api
      .get("/site-settings")
      .then((r) => setSettings({ ...DEFAULT_SETTINGS, ...r.data }))
      .catch(() => {});
  }, []);

  const socials = SOCIALS.filter((s) => isRealLink(settings[s.key]));
  const contacts = [
    settings.contactPhone && {
      icon: FaPhoneAlt,
      label: settings.contactPhone,
      href: `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`,
    },
    settings.contactEmail && { icon: FaEnvelope, label: settings.contactEmail, href: `mailto:${settings.contactEmail}` },
    settings.contactAddress && {
      icon: FaMapMarkerAlt,
      label: settings.contactAddress,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.contactAddress)}`,
    },
  ].filter(Boolean);

  return (
    <footer className="relative overflow-hidden bg-primary-900 text-white">
      <span className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary-700/40 blur-3xl" />
      <span className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-black/20 blur-3xl" />

      <div className="container-x relative">
        {/* NEWSLETTER BAND */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mb-px mt-14 grid items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 p-6 shadow-2xl shadow-black/20 ring-1 ring-white/15 sm:mt-16 sm:p-8 lg:grid-cols-2"
        >
          <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="relative flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-lg">
              <FaBell />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold sm:text-2xl">Get learning tips & new batch alerts</h3>
              <p className="mt-1 text-sm text-white/75">One useful email a month. No spam — unsubscribe anytime.</p>
            </div>
          </div>
          <div className="relative">
            <NewsletterForm onBrand />
          </div>
        </motion.div>

        {/* MAIN */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 py-12 sm:gap-x-8 sm:py-16 lg:grid-cols-12 lg:gap-x-6">
          <div className="col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="AchieverPath home"
              className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-lg shadow-black/10 transition-transform hover:scale-[1.03]"
            >
              <img src="/assets/logo.svg" alt="AchieverPath" className="h-11 w-auto object-contain" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Mentor-led, project-based IT courses for students and working professionals in Nepal — from your first line of code
              to your first tech job.
            </p>

            <ul className="mt-6 space-y-3.5">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex min-w-0 items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xs text-primary-200 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                      <c.icon />
                    </span>
                    <span className="break-words">{c.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.key}
                    href={settings[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-sm text-white/80 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary-800"
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            )}
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white/90">{col.title}</h4>
              <span className="mt-3 block h-0.5 w-8 rounded-full bg-accent-400" />
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <FooterLink href={l.href}>{l.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-5 text-xs text-white/50 sm:flex-row sm:py-6">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} AchieverPath. All rights reserved.</p>
          {/* Right margin keeps the back-to-top button clear of the floating chat button. */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-semibold text-white/75 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white sm:mr-16"
          >
            Back to top
            <FaArrowUp size={11} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
