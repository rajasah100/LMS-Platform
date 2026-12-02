"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import api from "../api/client";
import { LiveClassCard, NextClassSpotlight, statusAt, useNow } from "./LiveClassCards";

const EASE = [0.22, 1, 0.36, 1];

// Next live / upcoming classes across all courses, for the homepage: the
// next one as a countdown spotlight, the following two as compact cards.
// Hidden when nothing is scheduled. Join links are only present for
// enrolled students (the API leaves them out for everyone else).
const HomeLiveClasses = () => {
  const [classes, setClasses] = useState([]);
  const now = useNow(1000);
  const router = useRouter();

  useEffect(() => {
    api
      .get("/live-classes")
      .then((r) => setClasses(r.data))
      .catch(() => {});
  }, []);

  const upcoming = classes.filter((c) => statusAt(c, now) !== "ended").slice(0, 3);
  if (upcoming.length === 0) return null;
  const [next, ...rest] = upcoming;

  // "Enroll to join" takes visitors to that class's course page.
  const goToCourse = (c) => () => {
    const slug = c.course && typeof c.course === "object" ? c.course.slug : null;
    router.push(slug ? `/courses/${slug}` : "/courses");
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">Learn live, ask questions in real time</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
              Upcoming <span className="text-primary-600">live classes</span>
            </h2>
          </div>
          <Link href="/courses" className="text-sm font-bold text-primary-600 hover:underline">
            Browse courses →
          </Link>
        </motion.div>

        <div className={`mt-10 grid gap-5 ${rest.length ? "lg:grid-cols-5" : ""}`}>
          <div className={rest.length ? "lg:col-span-3" : ""}>
            <NextClassSpotlight c={next} now={now} onLockedClick={goToCourse(next)} />
          </div>
          {rest.length > 0 && (
            <div className="flex flex-col gap-4 lg:col-span-2">
              {rest.map((c, i) => (
                <LiveClassCard key={c._id} c={c} now={now} index={i} onLockedClick={goToCourse(c)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeLiveClasses;
