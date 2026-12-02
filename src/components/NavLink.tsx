"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkClassArg = { isActive: boolean };

type NavLinkProps = {
  to: string;
  end?: boolean;
  className?: string | ((arg: NavLinkClassArg) => string);
  children: ReactNode;
  onClick?: () => void;
};

// Drop-in replacement for react-router-dom's <NavLink>, backed by next/link.
const NavLink = ({ to, end, className, children, onClick }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
  const resolvedClassName = typeof className === "function" ? className({ isActive }) : className;

  return (
    <Link href={to} onClick={onClick} className={resolvedClassName}>
      {children}
    </Link>
  );
};

export default NavLink;
