"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import api from "@/api/client";
import { SkeletonDetail, LoadError } from "@/components/Skeletons";
import NotFound from "@/app/not-found";
import TiltCard from "@/components/motion/TiltCard";
import { useSEO } from "@/hooks/useSEO";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null); // "notFound" | "failed"

  useEffect(() => {
    api
      .get(`/posts/${slug}`)
      .then((r) => setPost(r.data))
      .catch((err) => setError(err.response?.status === 404 ? "notFound" : "failed"));
  }, [slug]);

  useSEO({
    title: post?.title,
    description: post?.excerpt,
    image: post?.coverImage,
  });

  if (error === "notFound") return <NotFound />;
  if (error) return <LoadError />;
  if (!post) return <div className="container-x pt-[var(--header-h)] pb-24"><SkeletonDetail /></div>;

  return (
    <div className="pt-[calc(var(--header-h)-17px)] pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: -18 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className="container-x max-w-3xl"
      >
        {post.coverImage && (
          <TiltCard maxTilt={5} lift={12} className="rounded-2xl">
            <img src={post.coverImage} alt="" className="h-72 w-full rounded-2xl object-cover" />
          </TiltCard>
        )}
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-primary-600">
          {post.author} · {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">{post.title}</h1>
        <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-ink/70">{post.content}</div>
        {post.tags?.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">#{t}</span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default BlogPost;
