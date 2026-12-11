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

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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
        className="flex items-center justify-center w-9 h-9 rounded-full text-accent hover:bg-white/5 transition-colors"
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
                  className="fixed top-20 right-4 z-50 w-[232px] xl:hidden bg-[#1c1c22]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.65)] p-2.5"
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
                            className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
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
                                className="absolute inset-0 rounded-xl bg-accent/15 border border-accent/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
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
