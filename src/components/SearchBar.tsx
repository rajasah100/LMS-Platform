"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes } from "react-icons/fa";
import api from "../api/client";

const SearchBar = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      return;
    }
    const t = setTimeout(() => {
      api.get("/search", { params: { q: query } }).then((r) => setResults(r.data)).catch(() => {});
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const hasResults = results && (results.courses.length || results.mentors.length || results.projects.length);

  return (
    <div className="relative" ref={boxRef}>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-ink/60 hover:bg-primary-50 hover:text-primary-600"
      >
        <FaSearch />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:w-96"
          >
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2">
              <FaSearch className="text-ink/30" />
              <input
                autoFocus
                placeholder="Search courses, mentors, projects…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full text-sm outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-ink/30 hover:text-ink/60">
                  <FaTimes />
                </button>
              )}
            </div>

            {query.trim().length >= 2 && (
              <div className="mt-3 max-h-80 overflow-y-auto">
                {!results && <p className="px-2 py-3 text-sm text-ink/40">Searching…</p>}
                {results && !hasResults && <p className="px-2 py-3 text-sm text-ink/40">No results for "{query}"</p>}

                {results?.courses.length > 0 && (
                  <div className="mb-3">
                    <p className="px-2 text-xs font-bold uppercase tracking-wide text-ink/40">Courses</p>
                    {results.courses.map((c) => (
                      <Link key={c._id} href={`/courses/${c.slug}`} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 text-sm hover:bg-primary-50">
                        {c.title}
                      </Link>
                    ))}
                  </div>
                )}
                {results?.mentors.length > 0 && (
                  <div className="mb-3">
                    <p className="px-2 text-xs font-bold uppercase tracking-wide text-ink/40">Mentors</p>
                    {results.mentors.map((m) => (
                      <Link key={m._id} href="/mentors" onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 text-sm hover:bg-primary-50">
                        {m.name}
                      </Link>
                    ))}
                  </div>
                )}
                {results?.projects.length > 0 && (
                  <div>
                    <p className="px-2 text-xs font-bold uppercase tracking-wide text-ink/40">Projects</p>
                    {results.projects.map((p) => (
                      <Link key={p._id} href="/projects" onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 text-sm hover:bg-primary-50">
                        {p.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
