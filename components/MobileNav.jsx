"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Cpu,
  FolderKanban,
  User,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { handleSectionNavClick } from "@/lib/scrollToSection";

const links = [
  { id: "home", name: "Home", path: "/#home", icon: Home },
  { id: "skills", name: "Skills", path: "/#skills", icon: Cpu },
  { id: "projects", name: "Projects", path: "/#projects", icon: FolderKanban },
  { id: "about", name: "About", path: "/#about", icon: User },
  { id: "contact", name: "Contact", path: "/#contact", icon: Mail },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportCenter = window.scrollY + window.innerHeight * 0.45;
      let current = "home";

      for (const item of links) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (viewportCenter >= top) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleLinkClick = (e, item) => {
    setActiveSection(item.id);
    setOpen(false);
    handleSectionNavClick(e, item.path);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="soft3d-tile flex items-center justify-center w-11 h-11 rounded-full text-accent"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                {/* Subtle backdrop to separate floating panel from page content */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] xl:hidden"
                />

                {/* Floating sidebar panel */}
                <motion.nav
                  aria-label="Mobile navigation"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="soft3d-glass fixed top-[max(5rem,calc(env(safe-area-inset-top)+4rem))] right-4 z-50 w-[232px] xl:hidden rounded-2xl p-2.5"
                >
                  <ul className="flex flex-col gap-1">
                    {links.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeSection === item.id;

                      return (
                        <li key={item.id}>
                          <Link
                            href={item.path}
                            onClick={(e) => handleLinkClick(e, item)}
                            className={`relative flex items-center gap-3 px-3.5 min-h-[44px] py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                              isActive
                                ? "text-accent"
                                : "text-white/75 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="mobileSidebarActivePill"
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-xl bg-accent/15 shadow-[0_0_16px_rgba(0,255,153,0.14),inset_0_2px_6px_rgba(255,255,255,0.08)]"
                              />
                            )}
                            <Icon className="relative z-10 w-[18px] h-[18px] shrink-0" />
                            <span className="relative z-10">{item.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.nav>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
