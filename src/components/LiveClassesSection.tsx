"use client";

import { useEffect, useState } from "react";
import { FaVideo } from "react-icons/fa";
import api from "../api/client";
import { LiveClassCard, NextClassSpotlight, statusAt, useNow } from "./LiveClassCards";

// Live classes for one course (course detail page). Anyone can see the
// schedule; the join link is only included for students with a confirmed
// enrollment (enforced server-side, not just hidden in the UI).
const LiveClassesSection = ({ courseId, onLockedClick }) => {
  const [classes, setClasses] = useState([]);
  const now = useNow(1000);

  useEffect(() => {
    api.get("/live-classes", { params: { courseId } }).then((r) => setClasses(r.data)).catch(() => {});
  }, [courseId]);

  const upcoming = classes.filter((c) => statusAt(c, now) !== "ended");
  if (upcoming.length === 0) return null;
  const [next, ...rest] = upcoming;

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <FaVideo className="text-primary-600" /> Live Classes
        </h2>
        <span className="text-xs font-semibold text-ink/40">
          {upcoming.length} upcoming {upcoming.length === 1 ? "session" : "sessions"}
        </span>
      </div>

      <div className="mt-4">
        <NextClassSpotlight c={next} now={now} onLockedClick={onLockedClick} showCourse={false} />
      </div>

      {rest.length > 0 && (
        <div className="mt-4 space-y-3">
          {rest.map((c, i) => (
            <LiveClassCard key={c._id} c={c} now={now} index={i} onLockedClick={onLockedClick} showCourse={false} />
          ))}
        </div>
      )}

      {next.locked && (
        <p className="mt-3 text-xs text-ink/50">Join links appear here once you're enrolled — you'll also get an email reminder 30 minutes before each class.</p>
      )}
    </section>
  );
};

export default LiveClassesSection;
