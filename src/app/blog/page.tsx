"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import api from "@/api/client";
import PageHero from "@/components/PageHero";
import { FaPenNib, FaLightbulb, FaRocket } from "react-icons/fa";
import { SkeletonCardGrid } from "@/components/Skeletons";
import TiltCard from "@/components/motion/TiltCard";
import { useSEO } from "@/hooks/useSEO";

const Blog = () => {
  useSEO({ title: "Blog", description: "Tips, guides, and career stories from the AchieverPath community." });
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/posts").then((r) => setPosts(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaPenNib, text: "AchieverPath Blog" }}
        title={
          <>
            Tips, guides, and <span className="text-primary-600">career stories</span>
          </>
        }
        description="Practical learning guides, interview tips and real career stories from the AchieverPath community."
        tiles={
          posts.length >= 3
            ? posts.slice(0, 3).map((p, i) => ({
                key: p._id,
                icon: [FaPenNib, FaLightbulb, FaRocket][i],
                label: p.title,
                sub: p.author,
                image: p.coverImage || undefined,
              }))
            : [
                { icon: FaPenNib, label: "Learning guides", sub: "Step-by-step tutorials" },
                { icon: FaLightbulb, label: "Interview tips", sub: "Crack your next interview" },
                { icon: FaRocket, label: "Career stories", sub: "From our alumni" },
              ]
        }
      />
      <div className="container-x">
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <div className="col-span-full"><SkeletonCardGrid count={3} /></div>}
          {!loading && posts.length === 0 && <p className="col-span-full text-center text-sm text-ink/40">No posts yet.</p>}
          {posts.map((p, i) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0, y: 28, rotateX: -25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.08 }}
              className="perspective-1000"
              style={{ transformPerspective: 1000 }}
            >
              <TiltCard maxTilt={6} lift={16} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <Link href={`/blog/${p.slug}`}>
                  {p.coverImage && <img src={p.coverImage} alt="" className="h-40 w-full object-cover" />}
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-ink line-clamp-2">{p.title}</h3>
                    <p className="mt-2 text-sm text-ink/60 line-clamp-2">{p.excerpt}</p>
                    <p className="mt-3 text-xs text-ink/40">{p.author} · {new Date(p.createdAt).toLocaleDateString()}</p>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
