"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/client";

// Partner / Community logo marquee
const CommunitiesSection = () => {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    api
      .get("/partners")
      .then((response) => {
        setPartners(response.data);
      })
      .catch(() => { });
  }, []);

  if (partners.length === 0) return null;

  // Duplicate logos for seamless infinite marquee
  const track = [...partners, ...partners];

  return (
    <section className="overflow-hidden bg-white py-14 sm:py-16">
      {/* ================= HEADER ================= */}
      <div className="container-x">
        <motion.p
          initial={{
            opacity: 0,
            y: 15,
            rotateX: -25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            rotateX: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          style={{ transformPerspective: 800 }}
          className="
            text-[30px] font-extrabold leading-tight tracking-[-1.5px] text-black sm:text-[36px] lg:text-[38px]
          "
        >
          Building the Future with{" "}
          <span className="text-primary-600">
            Industry & Academic Leaders!
          </span>
        </motion.p>
      </div>

      {/* ================= MARQUEE ================= */}
      <div className="relative mt-8">

        {/* Left fade */}
        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            left-0
            z-10
            w-16
            bg-gradient-to-r
            from-white
            to-transparent
            sm:w-32
          "
        />

        {/* Right fade */}
        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            right-0
            z-10
            w-16
            bg-gradient-to-l
            from-white
            to-transparent
            sm:w-32
          "
        />

        {/* Moving track */}
        <motion.div
          className="
            flex
            w-max
            items-center
            gap-2
            px-6
            sm:gap-3
          "
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {track.map((partner, index) => (
            <motion.div
              key={`${partner._id}-${index}`}
              whileHover={{
                scale: 1.1,
                y: -4,
                rotateY: 20,
              }}
              transition={{
                duration: 0.25,
              }}
              style={{ transformPerspective: 500 }}
              className="
                flex
                h-16
                w-[130px]
                shrink-0
                cursor-pointer
                items-center
                justify-center
                sm:h-20
                sm:w-[150px]
              "
            >
              <img
                src={partner.logo}
                alt={partner.name}
                title={partner.name}
                loading="lazy"
                className="
                  h-12
                  w-auto
                  max-w-[130px]
                  object-contain
                  sm:h-14
                  sm:max-w-[150px]
                "
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitiesSection;