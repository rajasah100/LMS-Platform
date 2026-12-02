"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaSearch, FaBookOpen, FaArrowRight, FaTimes, FaLayerGroup, FaGift } from "react-icons/fa";
import api from "@/api/client";
import { useSEO } from "@/hooks/useSEO";
import PageHero from "@/components/PageHero";

const categories = ["All", "DSA", "Machine Learning", "Generative AI", "Data Science", "Cybersecurity", "Full Stack", "Other"];

// Cover colors for books without an uploaded cover image — one per category,
// so the shelf looks varied but consistent.
const coverStyles = {
  DSA: "from-slate-700 to-slate-900",
  "Machine Learning": "from-indigo-600 to-indigo-900",
  "Generative AI": "from-purple-600 to-fuchsia-900",
  "Data Science": "from-teal-600 to-cyan-900",
  Cybersecurity: "from-emerald-700 to-gray-900",
  "Full Stack": "from-amber-500 to-orange-800",
  Other: "from-primary-600 to-primary-900",
};

// Card "display stand" tint and the book's back-cover color, per category.
const standStyles = {
  DSA: { stand: "bg-slate-100", back: "#1e293b" },
  "Machine Learning": { stand: "bg-indigo-50", back: "#312e81" },
  "Generative AI": { stand: "bg-purple-50", back: "#701a75" },
  "Data Science": { stand: "bg-teal-50", back: "#164e63" },
  Cybersecurity: { stand: "bg-emerald-50", back: "#111827" },
  "Full Stack": { stand: "bg-amber-50", back: "#9a3412" },
  Other: { stand: "bg-primary-50", back: "rgb(var(--color-primary-900))" },
};

const EASE = [0.22, 1, 0.36, 1];

// Uploaded cover image, or a drawn one: category label, title and author on a
// colored gradient, with a darker strip on the left as the spine.
const Cover = ({ book, small = false }) =>
  book.coverImage ? (
    <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover" />
  ) : (
    <div className={`relative flex h-full w-full flex-col bg-gradient-to-br text-white ${small ? "p-3 pl-5" : "p-4 pl-6"} ${coverStyles[book.category] || coverStyles.Other}`}>
      <span className="absolute inset-y-0 left-0 w-2.5 bg-black/25" />
      <span className="absolute inset-y-0 left-2.5 w-px bg-white/20" />
      <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">{book.category}</p>
      <p className={`mt-3 hyphens-auto break-words font-display font-extrabold leading-tight ${small ? "text-sm" : "text-base sm:text-lg"}`}>{book.title}</p>
      <div className="mt-auto">
        <span className="mb-2 block h-0.5 w-8 bg-white/50" />
        {book.author && <p className="text-xs font-medium text-white/80">{book.author}</p>}
      </div>
    </div>
  );

// A 3D book: front cover, page edges on the right and a back cover, all in
// one preserve-3d box that's turned to show its thickness. Hovering the card
// turns it further and lifts it.
const Book3D = ({ book }) => (
  <div className="relative aspect-[2/3] w-[52%] transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateY(-28deg)] group-hover:[transform:rotateY(-38deg)_translateY(-10px)]">
    <div className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-sm [transform:translateZ(9px)]">
      <Cover book={book} small />
      {/* light falloff across the cover + sweep on hover */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-black/15" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </div>
    <div className="absolute bottom-[3px] right-0 top-[3px] w-[18px] bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_2px,#e7e2dc_2px,#e7e2dc_3px)] [transform:translateX(6px)_rotateY(90deg)]" />
    <div
      className="absolute inset-0 rounded-md [transform:translateZ(-9px)]"
      style={{ background: (standStyles[book.category] || standStyles.Other).back }}
    />
  </div>
);

const BookCard = ({ book, index, onOpen }) => {
  const stand = (standStyles[book.category] || standStyles.Other).stand;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE, delay: (index % 4) * 0.07 }}
      className="group flex flex-col rounded-3xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-100 hover:shadow-xl"
    >
      {/* display stand */}
      <button
        type="button"
        onClick={() => onOpen(book)}
        aria-label={`Details: ${book.title}`}
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl py-9 outline-none [perspective:1000px] focus-visible:ring-2 focus-visible:ring-primary-500 ${stand}`}
      >
        <span className="absolute bottom-7 h-3 w-28 rounded-full bg-black/20 blur-md transition-all duration-500 group-hover:w-24 group-hover:bg-black/15" />
        <Book3D book={book} />
        {book.type && book.type !== "Book" && (
          <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-ink shadow-sm">{book.type}</span>
        )}
      </button>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <span className="w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-ink/60">{book.category}</span>
        <h3 className="mt-2 line-clamp-2 font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-primary-600">
          {book.title}
        </h3>
        {book.author && <p className="mt-0.5 line-clamp-1 text-xs text-ink/50">by {book.author}</p>}
        {book.description && <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink/60">{book.description}</p>}

        <div className="mt-auto flex items-center gap-2 pt-5">
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary-600 py-2.5 text-xs font-bold text-white transition-colors hover:bg-primary-700"
          >
            Read free <FaArrowRight size={10} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => onOpen(book)}
            className="rounded-full border border-gray-200 px-4 py-2.5 text-xs font-bold text-ink/60 transition-colors hover:border-primary-300 hover:text-primary-600"
          >
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Popup with the book's details and the link to read it.
const BookModal = ({ book, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={book.title}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-2xl gap-6 overflow-hidden rounded-3xl bg-white p-6 shadow-2xl sm:grid-cols-[180px_1fr] sm:p-8"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-ink/40 hover:bg-gray-100 hover:text-ink">
          <FaTimes />
        </button>
        <motion.div
          initial={{ rotateY: -40, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          style={{ transformPerspective: 1000 }}
          className="mx-auto aspect-[2/3] w-40 origin-left overflow-hidden rounded-r-lg rounded-l-sm shadow-xl sm:w-full"
        >
          <Cover book={book} small />
        </motion.div>
        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">{book.category}</span>
          <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink">{book.title}</h2>
          {book.author && <p className="mt-1 text-sm font-medium text-ink/50">by {book.author}</p>}
          {book.description && <p className="mt-4 text-sm leading-relaxed text-ink/70">{book.description}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-auto sm:pt-6">
            <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <FaBookOpen /> Read free
            </a>
            <span className="text-xs text-ink/40">Opens in a new tab</span>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

// Three covers fanned out and gently floating, for the page hero.
const FloatingStack = ({ books }) => {
  const reduce = useReducedMotion();
  const placeholders = [
    { _id: "a", title: "Algorithms", author: "", category: "DSA" },
    { _id: "b", title: "Deep Learning", author: "", category: "Machine Learning" },
    { _id: "c", title: "JavaScript", author: "", category: "Full Stack" },
  ];
  const shown = (books.length >= 3 ? books.slice(0, 3) : placeholders).map((b, i) => ({ b, i }));
  const poses = [
    { x: -110, rotate: -14, y: 20, z: 1 },
    { x: 0, rotate: 0, y: -10, z: 3 },
    { x: 110, rotate: 14, y: 20, z: 2 },
  ];

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-md sm:h-[340px]">
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-200/50 blur-3xl" />
      {shown.map(({ b, i }) => (
        <motion.div
          key={b._id}
          initial={{ opacity: 0, y: 80, rotate: 0, x: 0 }}
          animate={{ opacity: 1, x: poses[i].x, rotate: poses[i].rotate, y: poses[i].y }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
          style={{ zIndex: poses[i].z }}
          className="absolute left-1/2 top-1/2 -ml-[70px] -mt-[105px] sm:-ml-[80px] sm:-mt-[120px]"
        >
          <motion.div
            animate={reduce ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
            className="aspect-[2/3] w-[140px] overflow-hidden rounded-r-lg rounded-l-sm shadow-2xl sm:w-[160px]"
          >
            <Cover book={b} small />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

const ShelfSkeleton = () => (
  <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="rounded-3xl border border-gray-100 bg-white p-4">
        <div className="h-60 rounded-2xl bg-gray-100" />
        <div className="mt-4 h-4 w-20 rounded-full bg-gray-100" />
        <div className="mt-3 h-4 w-4/5 rounded bg-gray-200" />
        <div className="mt-2 h-3 w-1/2 rounded bg-gray-100" />
        <div className="mt-6 h-9 rounded-full bg-gray-100" />
      </div>
    ))}
  </div>
);

// Free books (plus notes/cheat sheets/links) managed from the admin
// dashboard's Library tab. All books are loaded once; category and search
// filter on the client so switching is instant and animates smoothly.
const Library = () => {
  useSEO({
    title: "Library",
    description: "Free programming books for DSA, Machine Learning, Generative AI, Data Science, Cybersecurity and Full Stack.",
  });
  const [books, setBooks] = useState([]);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  // Stable so the modal's scroll-lock effect runs only on open/close.
  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    api
      .get("/resources")
      .then((r) => setBooks(r.data))
      .catch(() => setBooks([]))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = { All: books.length };
    books.forEach((b) => (c[b.category] = (c[b.category] || 0) + 1));
    return c;
  }, [books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter(
      (b) =>
        (active === "All" || b.category === active) &&
        (!q ||
          b.title?.toLowerCase().includes(q) ||
          b.author?.toLowerCase().includes(q) ||
          b.description?.toLowerCase().includes(q))
    );
  }, [books, active, query]);

  const categoryCount = Object.keys(counts).length - 1;

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaBookOpen, text: "Free books" }}
        title={
          <>
            The AchieverPath <span className="text-primary-600">Library</span>
          </>
        }
        description="Handpicked programming books you can read free online — from algorithms to machine learning."
        stats={[
          { icon: FaBookOpen, value: loading ? "–" : books.length, label: "Books" },
          { icon: FaLayerGroup, value: loading ? "–" : categoryCount, label: "Topics" },
          { icon: FaGift, value: "100%", label: "Free" },
        ]}
        visual={<FloatingStack books={books} />}
      >
        <div className="relative max-w-md">
          <FaSearch className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or author…"
            className="w-full rounded-full border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm outline-none transition-shadow focus:border-primary-500 focus:shadow-md"
          />
        </div>
      </PageHero>

      <div className="container-x">
        {/* CATEGORY FILTER — the highlight pill slides between categories */}
        <div className="-mx-4 mt-10 overflow-x-auto px-4 pb-2">
          <div className="mx-auto flex w-max gap-2 rounded-full bg-gray-100 p-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active === c ? "text-white" : "text-ink/60 hover:text-ink"
                }`}
              >
                {active === c && (
                  <motion.span
                    layoutId="library-active-category"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary-600 shadow-md"
                  />
                )}
                <span className="relative">
                  {c}
                  {!loading && counts[c] ? <span className="ml-1.5 text-xs opacity-60">{counts[c]}</span> : null}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* SHELF */}
        <div className="mt-12">
          {loading ? (
            <ShelfSkeleton />
          ) : filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
              <FaBookOpen className="mx-auto text-4xl text-ink/15" />
              <p className="mt-4 text-sm text-ink/40">
                {query ? "No books match your search." : "No books in this category yet."}
              </p>
            </motion.div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((b, i) => (
                  <BookCard key={b._id} book={b} index={i} onOpen={setSelected} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>{selected && <BookModal book={selected} onClose={closeModal} />}</AnimatePresence>
    </div>
  );
};

export default Library;
