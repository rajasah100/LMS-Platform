"use client";

import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { motion, useReducedMotion } from "framer-motion";

// A preview card: real content (image + title + subtitle) when the page has
// data, otherwise an icon panel with a short description.
//   avatar: show `image` as a round profile photo instead of a banner
type Tile = { icon?: IconType; label: string; sub?: string; image?: string; avatar?: boolean; key?: string };
type Stat = { icon: IconType; value: ReactNode; label: string };
type PageHeroProps = {
  badge?: { icon?: IconType; text: string };
  title: ReactNode;
  description?: ReactNode;
  tiles?: Tile[];
  visual?: ReactNode;
  stats?: Stat[];
  children?: ReactNode;
};

const EASE = [0.22, 1, 0.36, 1];

// Panel colors for cards without an image, used in order.
const PANEL_STYLES = [
  "from-primary-500 to-primary-800",
  "from-indigo-500 to-indigo-800",
  "from-amber-400 to-orange-600",
];

// Positions of the three fanned-out cards: left, front-center, right.
const POSES = [
  { x: -165, rotate: -8, y: 24, z: 1 },
  { x: 0, rotate: 0, y: -6, z: 3 },
  { x: 165, rotate: 8, y: 24, z: 2 },
];

const PreviewCard = ({ item, index }: { item: Tile; index: number }) => (
  <div className="flex h-[210px] w-[150px] flex-col rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-black/5 sm:h-[230px] sm:w-[170px]">
    {item.image && item.avatar ? (
      <div className="flex h-24 items-center justify-center rounded-2xl bg-primary-50 sm:h-28">
        <img src={item.image} alt="" className="h-16 w-16 rounded-full object-cover ring-4 ring-white sm:h-20 sm:w-20" />
      </div>
    ) : item.image ? (
      <img src={item.image} alt="" className="h-24 w-full rounded-2xl object-cover sm:h-28" />
    ) : (
      <div className={`relative flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-3xl text-white sm:h-28 ${PANEL_STYLES[index % 3]}`}>
        <span className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-white/15" />
        <span className="absolute -bottom-6 -left-4 h-14 w-14 rounded-full bg-black/10" />
        {item.icon && <item.icon className="relative" />}
      </div>
    )}
    <p className="mt-3 line-clamp-2 font-display text-sm font-bold leading-snug text-ink">{item.label}</p>
    {item.sub && <p className="mt-1 line-clamp-2 text-xs leading-snug text-ink/50">{item.sub}</p>}
    <span className="mt-auto block h-1 w-10 rounded-full bg-primary-200" />
  </div>
);

// Three preview cards fanned out and gently floating — the default hero
// visual. Pass exactly three items.
export const FloatingTiles = ({ items }: { items: Tile[] }) => {
  const reduce = useReducedMotion();
  return (
    // Scaled down on phones so the fanned cards fit the screen width.
    <div className="relative mx-auto h-[300px] w-full max-w-md scale-[0.72] sm:h-[340px] sm:scale-100">
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-200/50 blur-3xl" />
      {items.slice(0, 3).map((item, i) => (
        <motion.div
          key={item.key || item.label}
          initial={{ opacity: 0, y: 80, rotate: 0, x: 0 }}
          animate={{ opacity: 1, x: POSES[i].x, rotate: POSES[i].rotate, y: POSES[i].y }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
          style={{ zIndex: POSES[i].z }}
          className="absolute left-1/2 top-1/2 -ml-[75px] -mt-[105px] sm:-ml-[85px] sm:-mt-[115px]"
        >
          <motion.div
            animate={reduce ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
          >
            <PreviewCard item={item} index={i} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

// Shared top-of-page hero used on every page except Home: badge, heading,
// description and optional extras (search box, stats…) on the left, an
// animated visual on the right.
//   badge:   { icon, text }
//   title:   heading content (wrap the highlighted words in <span className="text-primary-600">)
//   tiles:   three { icon, label } for the default floating visual
//   visual:  custom right-side element instead of tiles
//   stats:   optional [{ icon, value, label }]
//   children: extra content under the description (e.g. a search box)
const PageHero = ({ badge, title, description, tiles, visual, stats, children }: PageHeroProps) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/70 to-white">
    <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-100/60 blur-3xl" />
    <div className="container-x relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
        {badge && (
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-700 shadow-sm">
            {badge.icon && <badge.icon />} {badge.text}
          </span>
        )}
        <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70">{description}</p>}

        {children && <div className="mt-8">{children}</div>}

        {stats?.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm">
                  <s.icon />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-ink">{s.value}</p>
                  <p className="text-xs font-semibold text-ink/50">{s.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {visual || (tiles && <FloatingTiles items={tiles} />)}
    </div>
  </section>
);

export default PageHero;
