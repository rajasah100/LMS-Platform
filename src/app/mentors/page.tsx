"use client";

import { useEffect, useState } from "react";
import api from "@/api/client";
import MentorCard from "@/components/MentorCard";
import { SkeletonCardGrid } from "@/components/Skeletons";
import { useSEO } from "@/hooks/useSEO";
import PageHero from "@/components/PageHero";
import { FaChalkboardTeacher, FaUserTie, FaLightbulb } from "react-icons/fa";

const Mentors = () => {
  useSEO({
    title: "Mentors",
    description: "Meet the industry mentors and instructors behind AchieverPath's courses.",
  });
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/mentors").then((r) => setMentors(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-[var(--header-h)] pb-24">
      <PageHero
        badge={{ icon: FaChalkboardTeacher, text: "Our team" }}
        title={
          <>
            Meet our <span className="text-primary-600">mentors and instructors</span>
          </>
        }
        description="Industry experts with extensive experience in research and implementation."
        tiles={
          mentors.length >= 3
            ? mentors.slice(0, 3).map((m) => ({ key: m._id, label: m.name, sub: m.title, image: m.photo, avatar: true }))
            : [
                { icon: FaChalkboardTeacher, label: "Live sessions", sub: "Learn in real time" },
                { icon: FaUserTie, label: "Industry experts", sub: "Engineers & researchers" },
                { icon: FaLightbulb, label: "1:1 guidance", sub: "Personal mentorship" },
              ]
        }
      />
      <div className="container-x">
        {loading ? (
          <div className="mt-12"><SkeletonCardGrid count={6} /></div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.length === 0 && (
              <p className="col-span-full text-center text-sm text-ink/40">No mentors added yet — add some from the admin dashboard.</p>
            )}
            {mentors.map((m) => (
              <MentorCard key={m._id} mentor={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mentors;
