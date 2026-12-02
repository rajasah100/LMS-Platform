"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaCommentDots, FaTimes } from "react-icons/fa";

// Floating action buttons (WhatsApp, Call, Live chat) fixed to the bottom
// corner of every page — mirrors the "New / Live / Call" bubbles seen on
// coderpathshala.com. Replace the phone number / links with your real ones.
const WHATSAPP_NUMBER = "9779800000000"; // no +, no spaces
const PHONE_NUMBER = "+9779800000000";

const actions = [
  {
    label: "WhatsApp",
    icon: FaWhatsapp,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    color: "#25D366",
    badge: "New",
    badgeColor: "#ef4444",
  },
  {
    label: "Live Chat",
    icon: FaCommentDots,
    href: "/contact",
    color: "#0C8A6C",
    badge: "Live",
    badgeColor: "#22c55e",
    internal: true,
  },
  {
    label: "Call Us",
    icon: FaPhoneAlt,
    href: `tel:${PHONE_NUMBER}`,
    color: "#FF5A38",
    badge: "Call",
    badgeColor: "#FF5A38",
  },
];

const FloatingChatWidget = () => {
  // Starts collapsed so the buttons don't cover page content (on phones they
  // sat over the hero); one tap on the chat button opens them.
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open &&
          actions.map((a, i) => (
            <motion.a
              key={a.label}
              href={a.href}
              target={a.internal ? undefined : "_blank"}
              rel={a.internal ? undefined : "noreferrer"}
              initial={{ opacity: 0, scale: 0.6, y: 10, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotateY: 90 }}
              whileHover={{ scale: 1.12, rotateY: 15, z: 10 }}
              transition={{ delay: i * 0.06 }}
              className="relative flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
              style={{ backgroundColor: a.color, transformPerspective: 400 }}
              aria-label={a.label}
            >
              <a.icon size={18} />
              <span
                className="absolute -top-1.5 -left-2 rounded-full px-1.5 py-0.5 text-[9px] font-bold text-white shadow"
                style={{ backgroundColor: a.badgeColor }}
              >
                {a.badge}
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle contact options"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-xl"
      >
        {open ? <FaTimes /> : <FaCommentDots size={18} />}
      </button>
    </div>
  );
};

export default FloatingChatWidget;