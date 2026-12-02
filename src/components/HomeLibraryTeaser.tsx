"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaBookOpen, FaArrowRight, FaGift } from "react-icons/fa";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];

// Same per-category cover colors as the Library page.
const coverStyles = {
  DSA: "from-slate-700 to-slate-900",
  "Machine Learning": "from-indigo-600 to-indigo-900",
  "Generative AI": "from-purple-600 to-fuchsia-900",
  "Data Science": "from-teal-600 to-cyan-900",
  Cybersecurity: "from-emerald-700 to-gray-900",
  "Full Stack": "from-amber-500 to-orange-800",
  Other: "from-primary-600 to-primary-900",
};

const MiniCover = ({ book }) =>
  book.coverImage ? (
    <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover" />
  ) : (
    <div className={`relative flex h-full w-full flex-col bg-gradient-to-br p-3 pl-4 text-white ${coverStyles[book.category] || coverStyles.Other}`}>
      <span className="absolute inset-y-0 left-0 w-1.5 bg-black/25" />
      <p className="text-[8px] font-bold uppercase tracking-widest text-white/60">{book.category}</p>
      <p className="mt-2 hyphens-auto break-words font-display text-xs font-extrabold leading-tight">{book.title}</p>
      {book.author && <p className="mt-auto text-[9px] text-white/75">{book.author}</p>}
    </div>
  );

// Homepage strip promoting the free Library: copy + CTA on the left, a row
// of book covers on the right. Hidden until the library has books.
const HomeLibraryTeaser = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api
      .get("/resources")
      .then((r) => setBooks(r.data))
      .catch(() => {});
  }, []);

  if (books.length === 0) return null;
  const shown = books.slice(0, 5);
  // Say "books" only when the library really is mostly books.
  const bookCount = books.filter((b) => b.type === "Book").length;
  const noun = bookCount >= books.length / 2 ? "books" : "resources";

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-50 to-white px-6 py-12 ring-1 ring-primary-100 sm:px-12 lg:grid-cols-2">
          <span className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-100/70 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-700 shadow-sm">
              <FaGift /> 100% free
            </span>
            <h2 className="mt-4 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px]">
              {books.length} free {noun} in <span className="text-primary-600">our library</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60 sm:text-base">
              Handpicked programming {noun} on algorithms, machine learning, data science and more — free to read online, no signup needed.
            </p>
            <Link href="/library" className="btn-primary mt-7">
              <FaBookOpen /> Browse the library <FaArrowRight size={12} />
            </Link>
          </motion.div>

          <div className="relative flex items-end justify-center gap-3 sm:gap-4">
            {shown.map((b, i) => (
              <motion.a
                key={b._id}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                title={b.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: EASE }}
                className={`group block w-[18%] min-w-[64px] max-w-[120px] ${i % 2 ? "mb-6" : ""} ${i > 3 ? "hidden sm:block" : ""}`}
              >
                <div className="aspect-[2/3] overflow-hidden rounded-r-md rounded-l-sm shadow-lg transition-all duration-300 group-hover:-translate-y-3 group-hover:rotate-[-3deg] group-hover:shadow-2xl">
                  <MiniCover book={b} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeLibraryTeaser;
