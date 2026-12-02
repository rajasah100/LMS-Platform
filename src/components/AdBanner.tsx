"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import api, { safeStorage } from "../api/client";

const SESSION_KEY = "sw_ad_dismissed";

const AdBanner = () => {
  const [ad, setAd] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(safeStorage.getItem(SESSION_KEY, "session") === "1");
    api
      .get("/ads/active")
      .then((r) => setAd(r.data))
      .catch(() => {});
  }, []);

  if (!ad || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    safeStorage.setItem(SESSION_KEY, "1", "session");
  };

  const image = (
    <img src={ad.image} alt="Advertisement" className="h-12 w-full object-cover sm:h-14" />
  );

  return (
    <div className="relative w-full bg-ink">
      {ad.link ? (
        <a href={ad.link} target="_blank" rel="noopener noreferrer" className="block">
          {image}
        </a>
      ) : (
        image
      )}
      <button
        onClick={handleDismiss}
        aria-label="Dismiss ad"
        className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-xs text-white hover:bg-black/60"
      >
        <FaTimes />
      </button>
    </div>
  );
};

export default AdBanner;