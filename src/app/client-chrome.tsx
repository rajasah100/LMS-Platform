"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingChatWidget from "@/components/FloatingChatWidget";
import PromoPopup from "@/components/PromoPopup";
import ScrollToTop from "@/components/ScrollToTop";

export default function ClientChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isStandalone = pathname.startsWith("/payment");

  return (
    <>
      <Toaster position="top-right" />
      <ScrollToTop />
      {!isStandalone && <Navbar />}
      {children}
      {!isStandalone && <Footer />}
      {!isStandalone && <FloatingChatWidget />}
      {!isStandalone && <PromoPopup />}
    </>
  );
}
