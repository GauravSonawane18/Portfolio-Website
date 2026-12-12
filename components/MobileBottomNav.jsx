"use client";

import { useEffect, useState } from "react";
import { FiHome, FiCode, FiLayers, FiUser, FiMail } from "react-icons/fi";
import { scrollToSectionById } from "@/lib/scrollToSection";

const navItems = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "skills", label: "Skills", icon: FiCode },
  { id: "projects", label: "Projects", icon: FiLayers },
  { id: "about", label: "About", icon: FiUser },
  { id: "contact", label: "Contact", icon: FiMail },
];

export default function MobileBottomNav({ visible }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.innerHeight * 0.45;
      let current = 0;

      navItems.forEach((item, index) => {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = index;
          }
        }
      });

      setActiveIndex(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelect = (index, id) => {
    setActiveIndex(index);
    scrollToSectionById(id);
  };

  // Notch wrapper is 200% wide with the notch centered at 50%.
  // Shifting by (activeIndex - 2) * 10% moves the notch to 10%, 30%, 50%, 70%, 90% of the bar.
  const notchShiftPercent = (activeIndex - 2) * 10;

  return (
    <div
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 w-[min(92vw,370px)] xl:hidden transition-all duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-24 opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative h-[58px] w-full">
        {/* GPU-composited background bar with sliding curved notch */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(0,255,153,0.16),0_6px_16px_rgba(0,0,0,0.55)]">
          <div
            className="absolute top-0 bottom-0 -left-1/2 w-[200%] flex transition-transform duration-300 ease-out will-change-transform"
            style={{ transform: `translate3d(${notchShiftPercent}%, 0, 0)` }}
          >
            <div className="flex-1 bg-[#1c1c24]" />
            <svg
              viewBox="0 0 76 58"
              className="h-full w-[76px] shrink-0"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C14,0 16,32 38,32 C60,32 62,0 76,0 L76,58 L0,58 Z"
                fill="#1c1c24"
              />
            </svg>
            <div className="flex-1 bg-[#1c1c24]" />
          </div>
        </div>

        {/* GPU-composited floating accent circle for active icon */}
        <div
          className="absolute -top-4 left-0 w-1/5 flex justify-center transition-transform duration-300 ease-out will-change-transform z-20 pointer-events-none"
          style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
        >
          <div className="w-11 h-11 rounded-full bg-accent text-[#18181f] flex items-center justify-center shadow-[0_6px_20px_rgba(0,255,153,0.45)]">
            {(() => {
              const ActiveIcon = navItems[activeIndex].icon;
              return <ActiveIcon className="text-xl stroke-[2.2]" />;
            })()}
          </div>
        </div>

        {/* Interactive icon buttons */}
        <div className="relative z-10 grid grid-cols-5 h-full items-center">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(index, item.id)}
                aria-label={item.label}
                className="flex flex-col items-center justify-center gap-1 h-full focus:outline-none"
              >
                <Icon
                  className={`text-lg transition-all duration-200 ease-out ${
                    isActive
                      ? "opacity-0 scale-50"
                      : "text-white/60 hover:text-white opacity-100 scale-100"
                  }`}
                />
                <span
                  className={`text-[10px] font-medium leading-none tracking-wide transition-colors duration-200 ${
                    isActive ? "text-accent" : "text-white/60"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
