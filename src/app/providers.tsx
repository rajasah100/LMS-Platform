"use client";

import type { ReactNode } from "react";
import { StudentAuthProvider } from "@/context/StudentAuthContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StudentAuthProvider>{children}</StudentAuthProvider>
  );
}
