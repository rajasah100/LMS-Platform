"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaChartBar, FaTools, FaProjectDiagram } from "react-icons/fa";
import {
  SiPython, SiJavascript, SiReact, SiNodedotjs, SiPostgresql, SiPandas, SiScikitlearn, SiTensorflow, SiPytorch,
  SiLangchain, SiDocker, SiGit, SiLinux, SiNumpy, SiKalilinux, SiHuggingface, SiTailwindcss, SiNextdotjs,
  SiMongodb, SiJupyter, SiExpress, SiGithub, SiHtml5, SiCss, SiMysql,
} from "react-icons/si";
import api from "../api/client";

const EASE = [0.22, 1, 0.36, 1];

// Brand logos by skill name (lower-case). Skills without a logo here fall
// back to an image uploaded in admin, or the skill's first letter.
const LOGOS = {
  python: SiPython,
  javascript: SiJavascript,
  react: SiReact,
  "node.js": SiNodedotjs,
  nodejs: SiNodedotjs,
  sql: SiPostgresql,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  pandas: SiPandas,
  "scikit-learn": SiScikitlearn,
  tensorflow: SiTensorflow,
  pytorch: SiPytorch,
  langchain: SiLangchain,
  "power bi": FaChartBar,
  docker: SiDocker,
  git: SiGit,
  github: SiGithub,
  linux: SiLinux,
  "kali linux": SiKalilinux,
  numpy: SiNumpy,
  "hugging face": SiHuggingface,
  tailwind: SiTailwindcss,
  "tailwind css": SiTailwindcss,
  "next.js": SiNextdotjs,
  mongodb: SiMongodb,
  jupyter: SiJupyter,
  express: SiExpress,
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss,
};

const SkillTile = ({ skill }) => {
  const Logo = LOGOS[skill.name?.trim().toLowerCase()];
  const color = skill.color || "#6b4226";
  const bg = skill.bg || "#f6efe9";

  return (
    <div
      className="group/tile flex shrink-0 items-center gap-3 rounded-2xl border border-gray-100 bg-white py-3 pl-3 pr-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
      style={{ ["--brand" as string]: color }}
    >
      <span
        className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl text-2xl transition-colors duration-300"
        style={{ backgroundColor: bg, color }}
      >
        <span className="absolute inset-0 scale-0 rounded-xl bg-[var(--brand)] transition-transform duration-300 group-hover/tile:scale-100" />
        <span className="relative transition-colors duration-300 group-hover/tile:text-white">
          {skill.image ? (
            <img src={skill.image} alt="" className="h-6 w-6 object-contain" />
          ) : Logo ? (
            <Logo />
          ) : (
            <span className="font-display text-lg font-black">{skill.name?.charAt(0)}</span>
          )}
        </span>
      </span>
      <span className="whitespace-nowrap font-display text-base font-bold text-ink">{skill.name}</span>
    </div>
  );
};

// One endless row. Two copies side by side + translateX(-50%) loops
// seamlessly; hovering the row pauses it.
const MarqueeRow = ({ items, reverse = false, duration = 50 }) => (
  <div className="group/row overflow-hidden py-2">
    <div
      className={`flex w-max gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} group-hover/row:[animation-play-state:paused]`}
      style={{ animationDuration: `${duration}s` }}
    >
      {[...items, ...items].map((s, i) => (
        <SkillTile key={`${s._id}-${i}`} skill={s} />
      ))}
    </div>
  </div>
);

const SkillsSection = () => {
  const [skills, setSkills] = useState([]);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    api.get("/skills").then((r) => setSkills(r.data)).catch(() => {});
    api.get("/projects").then((r) => setProjectCount(r.data.length)).catch(() => {});
  }, []);

  if (skills.length === 0) return null;

  // Short lists are repeated so each half of a row is wider than the screen.
  const base = skills.length >= 10 ? skills : [...skills, ...skills, ...skills];
  const rowB = [...base].reverse();

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* soft dotted backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(var(--color-primary-200))_1px,transparent_1px)] [background-size:22px_22px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[18px] font-medium tracking-tight text-[#292929] sm:text-[20px]">Master these powerful tools and technologies</p>
          <h2 className="mt-1 text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]">
            Skills You'll <span className="text-primary-600">Learn</span>
          </h2>
          <p className="mt-3 text-sm text-ink/60 sm:text-base">
            The same tools engineers use every day — you'll use them hands-on in live classes and real projects.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm ring-1 ring-gray-100">
              <FaTools className="text-primary-600" /> {skills.length}+ tools & technologies
            </span>
            {projectCount > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm ring-1 ring-gray-100">
                <FaProjectDiagram className="text-primary-600" /> Used in {projectCount} student projects
              </span>
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative mt-10 space-y-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <MarqueeRow items={base} duration={55} />
        <MarqueeRow items={rowB} reverse duration={60} />
      </motion.div>

      <div className="container-x relative mt-10 text-center">
        <Link
          href="/courses"
          className="group inline-flex items-center gap-2 text-sm font-bold text-primary-600 hover:underline"
        >
          See which course teaches what <FaArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default SkillsSection;
