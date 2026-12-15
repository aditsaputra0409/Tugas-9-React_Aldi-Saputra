import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import ArrowIcon from "./ArrowIcon";
import type { NavItem } from "../types";

interface NavbarProps {
  items: NavItem[];
}

export default function Navbar({ items }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f7f5]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center bg-black text-[11px] font-black italic tracking-[-0.08em] text-white transition-transform group-hover:-rotate-6">
            SU
          </span>
          <span className="text-xl font-black tracking-[-0.06em]">STEPUP</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-black text-white"
                    : "text-black/55 hover:bg-black/5 hover:text-black"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition-colors hover:bg-black hover:text-white lg:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label="Buka menu navigasi"
        >
          <span className="flex w-4 flex-col gap-1.5">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-black/10 bg-[#f7f7f5] px-5 py-4 lg:hidden">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-black/10 py-4 text-base font-semibold last:border-0 ${
                  isActive ? "text-black" : "text-black/55"
                }`
              }
            >
              {item.label}
              <ArrowIcon />
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
