"use client";

import { createContext, useContext, useEffect, useState } from "react";

const SECTION_IDS = ["home", "skills", "projects", "about", "contact"];

const ActiveSectionContext = createContext({
  activeId: "home",
  activeIndex: 0,
});

export function SectionFocusProvider({ children }) {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const vh = window.innerHeight || 800;

      if (window.scrollY < 40) {
        setActiveId("home");
        return;
      }

      const docBottom =
        document.documentElement.scrollHeight - (window.scrollY + vh);
      if (docBottom < 40) {
        setActiveId("contact");
        return;
      }

      let bestId = "home";
      let bestVisible = -1;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(vh, rect.bottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        if (visibleHeight > bestVisible) {
          bestVisible = visibleHeight;
          bestId = id;
        }
      }

      setActiveId(bestId);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = SECTION_IDS.indexOf(activeId);

  return (
    <ActiveSectionContext.Provider value={{ activeId, activeIndex }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function SectionFocus({ id, children }) {
  const { activeId, activeIndex } = useContext(ActiveSectionContext);
  const myIndex = SECTION_IDS.indexOf(id);
  const isActive = activeId === id;
  const isAbove = myIndex < activeIndex;

  return (
    <div
      className={`transition-all duration-500 ease-out will-change-transform ${
        isActive
          ? "opacity-100 scale-100 translate-y-0"
          : isAbove
          ? "opacity-[0.14] scale-[0.975] -translate-y-4"
          : "opacity-[0.14] scale-[0.975] translate-y-4"
      }`}
    >
      {children}
    </div>
  );
}
