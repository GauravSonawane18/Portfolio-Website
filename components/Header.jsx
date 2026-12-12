"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import MobileBottomNav from "./MobileBottomNav";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { handleSectionNavClick } from "@/lib/scrollToSection";

const Header = () => {
  const magnetic = useMagnetic();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed z-50 top-[max(1rem,env(safe-area-inset-top))] -translate-x-1/2 w-full px-4"
    >
      {/* DYNAMIC ISLAND */}
      <div
        className={`
          soft3d-glass
          rounded-full
          flex items-center justify-between
          w-full max-w-[900px] 
          mx-auto
          py-2 px-4 sm:px-6 md:px-10
          gap-3 sm:gap-4
          max-xl:transition-all max-xl:duration-300 max-xl:ease-out
          ${
            scrolledPastHero
              ? "max-xl:-translate-y-24 max-xl:opacity-0 max-xl:pointer-events-none"
              : "max-xl:translate-y-0 max-xl:opacity-100"
          }
        `}
      >
        {/* Logo */}
        <Link
          href="/#home"
          onClick={(e) => handleSectionNavClick(e, "/#home")}
          className="flex items-center gap-2.5 group"
        >
          <div className="soft3d-pill-accent w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold">
            GS
          </div>
          <span className="sm:inline text-lg font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.16)]">
            Gaurav<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-8">
          <Nav />
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden xl:block">
          <div
            ref={magnetic.ref}
            onMouseMove={magnetic.onMouseMove}
            onMouseLeave={magnetic.onMouseLeave}
          >
            <Link
              href="/#contact"
              onClick={(e) => handleSectionNavClick(e, "/#contact")}
            >
              <Button size="sm" className="rounded-full">
                Hire Me
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Trigger */}
        <div className="flex xl:hidden ml-auto">
          <MobileNav />
        </div>
      </div>
    </motion.header>
    <MobileBottomNav visible={scrolledPastHero} />
    </>
  );
};

export default Header;
