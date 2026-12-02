"use client";

import { useEffect, useState } from "react";
import { FaUserGraduate, FaBriefcase, FaStar } from "react-icons/fa";
import api from "@/api/client";
import PageHero from "@/components/PageHero";
import AlumniCard from "@/components/AlumniCard";
import { SkeletonCardGrid } from "@/components/Skeletons";
import { useSEO } from "@/hooks/useSEO";

const Alumni = () => {
  useSEO({
    title: "Our Alumni",
    description: "See where AchieverPath students are placed and what they say about their journey.",
  });
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/alumni").then((r) => setAlumni(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-[var(--header-h)]">
      <PageHero
        badge={{ icon: FaUserGraduate, text: "Our alumni" }}
        title={
          <>
            Our <span className="text-primary-600">proud alumni</span>
          </>
        }
        description="See where our students are placed and what they say about us."
        tiles={
          alumni.length >= 3
            ? alumni.slice(0, 3).map((a) => ({ key: a._id, label: a.name, sub: `${a.role} · ${a.organization}`, image: a.photo, avatar: true }))
            : [
                { icon: FaUserGraduate, label: "Graduates", sub: "Job-ready learners" },
                { icon: FaBriefcase, label: "Placed at top companies", sub: "Real job offers" },
                { icon: FaStar, label: "Success stories", sub: "In their own words" },
              ]
        }
      />

      {/* ALUMNI GRID */}
      <section className="py-16">
        <div className="container-x">
          {loading ? (
            <SkeletonCardGrid count={6} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {alumni.length === 0 && (
                <p className="col-span-full text-center text-sm text-ink/40">
                  No alumni added yet — add some from the admin dashboard.
                </p>
              )}
              {alumni.map((a, i) => (
                <AlumniCard key={a._id} alumnus={a} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Alumni;
