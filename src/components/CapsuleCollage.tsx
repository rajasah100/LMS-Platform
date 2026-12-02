import { motion } from "framer-motion";

// Tall pill-shaped overlapping photo collage with a diagonal accent ribbon behind it —
// AchieverPath's signature hero visual, re-themed to the warm orange + navy palette.
const photos = [
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80",
    lift: 0,
    focus: "object-top",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80",
    lift: -36,
    focus: "object-top",
  },
  {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80",
    lift: 0,
    focus: "object-top",
  },
  {
    src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=500&q=80",
    lift: -36,
    focus: "object-center",
  },
];

const CapsuleCollage = () => {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-xl overflow-hidden sm:h-[480px]">
      {/* diagonal accent ribbon */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[140%] w-[60%] -translate-x-1/2 -translate-y-1/2 rotate-[18deg] bg-gradient-to-br from-primary-400 via-primary-500 to-primary-700" />
      </div>

      <div className="flex h-full items-center justify-center gap-3 sm:gap-4">
        {photos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: p.lift }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6, ease: "easeOut" }}
            className="h-full w-1/4 overflow-hidden rounded-full shadow-xl ring-4 ring-white"
            style={{ transform: `translateY(${p.lift}px)` }}
          >
            <img src={p.src} alt="" className={`h-full w-full object-cover ${p.focus}`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CapsuleCollage;
