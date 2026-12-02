"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

// Renders a YouTube iframe if the URL looks like a YouTube link, otherwise
// falls back to a plain HTML5 <video> tag (works for direct mp4/Cloudinary
// URLs). Covers the two upload paths documented in the README.
const getEmbedUrl = (url) => {
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
  return null;
};

const VideoPlayerModal = ({ videoUrl, title, onClose }) => {
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: -20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.92, rotateX: 12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{ transformPerspective: 1400 }}
          className="w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"
        >
          <div className="flex items-center justify-between bg-ink px-4 py-3">
            <p className="truncate text-sm font-bold text-white">{title}</p>
            <button onClick={onClose} aria-label="Close" className="text-white/70 hover:text-white">
              <FaTimes />
            </button>
          </div>
          <div className="aspect-video w-full bg-black">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video controls autoPlay className="h-full w-full" src={videoUrl}>
                Your browser doesn't support embedded video.
              </video>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoPlayerModal;