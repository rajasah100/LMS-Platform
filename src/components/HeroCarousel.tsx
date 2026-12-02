"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaArrowRight,
  FaSearch,
} from "react-icons/fa";
import api from "../api/client";
import TiltCard from "./motion/TiltCard";
import { SkeletonHero } from "./Skeletons";

const AUTO_SLIDE_MS = 4500;

const domains = [
  "DSA",
  "Machine Learning",
  "Generative AI",
  "Data Science",
  "Cybersecurity",
  "Full Stack",
];

// Split hero — heading + domain search on the left, auto-sliding image banner
// on the right. Banner images (and optional heading/description/CTA text)
// are managed from the admin dashboard (Hero Banners tab).
const HeroCarousel = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [domain, setDomain] = useState("");
  const [domainOpen, setDomainOpen] = useState(false);
  const domainRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onClickOutside = (e) => {
      if (domainRef.current && !domainRef.current.contains(e.target))
        setDomainOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    api
      .get("/hero-banners")
      .then((r) => setBanners(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (banners.length < 2) return;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % banners.length),
      AUTO_SLIDE_MS,
    );
    return () => clearInterval(t);
  }, [banners.length]);

  if (loading) return <SkeletonHero />;

  // The left side is static, so it always shows; the image panel on the
  // right only appears once banners have been added from the admin panel.
  const goTo = (i) => setIndex((i + banners.length) % banners.length);
  const current = banners[index];
  const hasOverlay =
    current && (current.heading || current.description || current.link);
  const ctaLabel = current?.buttonText || "Explore Programs";

  const handleExplore = () => {
    router.push(
      domain ? `/courses?category=${encodeURIComponent(domain)}` : "/courses",
    );
  };

  const Image = current && (
    <motion.img
      key={current._id}
      src={current.image}
      alt=""
      initial={{ opacity: 0, scale: 1.12, rotateY: 8 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 1.05, rotateY: -8 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );

  return (
    <section className="mt-[var(--header-h)] w-full py-12 sm:py-16 lg:py-20">
      <div
        className={`container-x grid items-center gap-10 lg:gap-16 ${current ? "lg:grid-cols-2" : "max-w-3xl"}`}
      >
        {/* LEFT — heading + domain search */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: -25 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1000 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-700">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
              Mentor-led tech training in Nepal
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[56px]">
              Launch your <span className="text-primary-600">tech career</span>{" "}
              with mentor-led courses
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Project-based training in DSA, Machine Learning, Generative AI and
              Cybersecurity - with real internships and placement support.
            </p>
          </motion.div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1" ref={domainRef}>
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
              <button
                type="button"
                onClick={() => setDomainOpen((o) => !o)}
                className={`w-full rounded-full border bg-white py-3.5 pl-11 pr-10 text-left text-sm font-medium outline-none transition-colors ${
                  domainOpen ? "border-primary-500" : "border-gray-200"
                } ${domain ? "text-ink" : "text-ink/40"}`}
              >
                {domain || "Select your domain"}
              </button>
              <FaChevronDown
                className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-ink/30 transition-transform ${
                  domainOpen ? "rotate-180" : ""
                }`}
              />

              <AnimatePresence>
                {domainOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"
                  >
                    {domains.map((d) => (
                      <li key={d}>
                        <button
                          type="button"
                          onClick={() => {
                            setDomain(d);
                            setDomainOpen(false);
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink transition-colors hover:bg-primary-50"
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                              domain === d
                                ? "border-primary-600"
                                : "border-ink/20"
                            }`}
                          >
                            {domain === d && (
                              <span className="h-2 w-2 rounded-full bg-primary-600" />
                            )}
                          </span>
                          {d}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={handleExplore}
              className="btn-primary w-full shrink-0 justify-center sm:w-auto"
            >
              Explore Now <FaArrowRight />
            </button>
          </div>
        </div>

        {/* RIGHT — sliding image */}
        {current && (
          <TiltCard
            maxTilt={8}
            lift={20}
            className="relative h-64 w-full overflow-hidden rounded-3xl shadow-xl sm:h-80 md:h-96 lg:h-[420px]"
          >
            <AnimatePresence mode="wait">{Image}</AnimatePresence>

            {hasOverlay && (
              <>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current._id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-x-0 bottom-0 p-6 sm:p-8"
                  >
                    {current.heading && (
                      <h3 className="max-w-md font-display text-xl font-extrabold leading-snug text-white drop-shadow-md sm:text-2xl">
                        {current.heading}
                      </h3>
                    )}
                    {current.description && (
                      <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/85">
                        {current.description}
                      </p>
                    )}
                    {current.link && (
                      <Link
                        href={current.link}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-lg transition-transform hover:scale-105"
                      >
                        {ctaLabel} <FaArrowRight size={12} />
                      </Link>
                    )}
                  </motion.div>
                </AnimatePresence>
              </>
            )}

            {banners.length > 1 && (
              <>
                <button
                  onClick={() => goTo(index - 1)}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink shadow-md hover:bg-white"
                >
                  <FaChevronLeft />
                </button>
                <button
                  onClick={() => goTo(index + 1)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink shadow-md hover:bg-white"
                >
                  <FaChevronRight />
                </button>

                <div className="absolute right-4 top-4 flex gap-2">
                  {banners.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        i === index ? "w-6 bg-white" : "w-2 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </TiltCard>
        )}
      </div>
    </section>
  );
};

export default HeroCarousel;
