"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FaPaperPlane } from "react-icons/fa";
import api from "../api/client";

// `onBrand`: white button, for use on a brown (primary-colored) background.
const NewsletterForm = ({ onBrand = false }: { onBrand?: boolean }) => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/newsletter", { email });
      toast.success(data.message);
      setEmail("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        required
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full min-w-0 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-primary-400"
      />
      <button
        disabled={submitting}
        aria-label="Subscribe"
        className={`flex shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${
          onBrand ? "bg-white px-5 text-primary-700 hover:bg-primary-50" : "bg-primary-600 text-white hover:bg-primary-700"
        }`}
      >
        <FaPaperPlane size={13} />
        {onBrand && <span className="hidden sm:inline">Subscribe</span>}
      </button>
    </form>
  );
};

export default NewsletterForm;