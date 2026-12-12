"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Experience
const experience = {
  icon: "/assets/resume/badge.svg",
  title: "Experience",
  description: "My experience in the industry",
  items: [
    {
      company: "WebKorps Services",
      position: "Java Development Intern",
      duration: "May 2024 - Jul 2024",
    },
    {
      company: "Techno Solutions",
      position: "Python Development Intern",
      duration: "Jan 2024 - Mar 2024",
    },
  ],
};

// About data
const about = {
  title: "About me",
  description: [
    "I’m a curious and driven individual who believes that the best ideas come from a mix of creativity, collaboration, and constant learning. With a strong foundation in problem-solving and attention to detail, I enjoy turning challenges into opportunities for growth. I value teamwork, clear communication, and bringing positive energy to every project I work on. Whether I'm building, designing, or brainstorming, I approach every task with passion, persistence, and a mindset focused on delivering real impact.",
  ],
  items: [
    {
      fieldName: "Nationality",
      fieldValue: "Indian",
    },
    {
      fieldName: "Freelance",
      fieldValue: "Available",
    },
  ],
};

// Education
const education = {
  icon: "/assets/resume/cap.svg",
  title: "Education",
  description: "My Educational Background",
  items: [
    {
      institution: "Pimpri Chinchwad University",
      degree: "Master of Computer Applications",
      duration: "Aug 2024 - Jun 2026",
    },
    {
      institution: "MGM University, Sambhajinagar",
      degree: "Bachelor of Science (IT)",
      duration: "Aug 2021 - Jun 2024",
    },
  ],
};

const interests = [
  "Exploring emerging technologies in AI & Web Development",
  "Building side projects to learn new tools",
  "Solving logical & algorithmic challenges",
  "Learning system design & scalable architectures",
  "Swimming – discipline, Stability endurance",
  "Badminton & Table Tennis – agility and strategic thinking",
];

const navTabs = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "interest", label: "Interest", icon: Sparkles },
];

const COMPACT_TILE_STYLE =
  "bg-gradient-to-br from-[#363648] to-[#232331] shadow-[0_10px_22px_-6px_rgba(0,0,0,0.28),inset_0_2px_8px_rgba(255,255,255,0.09),inset_0_-3px_8px_rgba(0,0,0,0.18)]";

function AboutTabPanel({ tab, compact = false }) {
  if (tab === "about") {
    return (
      <div className="flex flex-col text-left">
        {!compact && (
          <h3 className="text-3xl sm:text-4xl font-bold py-0 text-center xl:text-left">
            {about.title}
          </h3>
        )}

        <div className="overflow-visible">
          <div
            className={`rounded-2xl ${
              compact
                ? `p-3.5 my-3 ${COMPACT_TILE_STYLE}`
                : "soft3d-surface p-5 my-5 w-full"
            }`}
          >
            <p className="text-white/80 text-xs sm:text-base leading-relaxed">
              {about.description}
            </p>
          </div>

          <ul
            className={`grid ${
              compact
                ? "grid-cols-2 gap-2.5 my-2"
                : "grid-cols-1 lg:grid-cols-3 my-4 gap-4"
            }`}
          >
            {about.items.map((item, index) => (
              <li
                key={index}
                className={`flex flex-col justify-center gap-0.5 ${
                  compact
                    ? `py-2.5 px-3 rounded-xl items-start ${COMPACT_TILE_STYLE}`
                    : "soft3d-tile h-[76px] py-2 px-5 rounded-xl items-center lg:items-start"
                }`}
              >
                <span
                  className={`text-accent font-medium ${
                    compact ? "text-[10px]" : "text-xs"
                  }`}
                >
                  {item.fieldName}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.8)] ${
                      compact ? "w-1.5 h-1.5" : "w-[6px] h-[6px]"
                    }`}
                  />
                  <h2
                    className={`text-white font-medium ${
                      compact
                        ? "text-xs sm:text-sm"
                        : "text-base max-w-[260px] text-center lg:text-left"
                    }`}
                  >
                    {item.fieldValue}
                  </h2>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (tab === "experience") {
    return (
      <div className={`flex flex-col ${compact ? "gap-4 text-left" : "gap-[30px] text-center xl:text-left"}`}>
        <div>
        {!compact && (
          <h3 className="text-3xl sm:text-4xl font-bold">
            {experience.title}
          </h3>
        )}
          <p className={`text-white/60 text-xs sm:text-base leading-relaxed mt-1.5 ${compact ? "" : "max-w-[600px] mx-auto xl:mx-0 mt-4"}`}>
            {experience.description}
          </p>
        </div>

        <div className="overflow-visible">
          <ul className={`grid grid-cols-1 ${compact ? "gap-3.5" : "lg:grid-cols-2 gap-[30px]"}`}>
            {experience.items.map((item, index) => (
              <li
                key={index}
                className={`rounded-2xl flex flex-col justify-center gap-1 ${
                  compact
                    ? `py-4 px-4 items-start ${COMPACT_TILE_STYLE}`
                    : "soft3d-tile h-[184px] py-6 px-8 items-center lg:items-start"
                }`}
              >
                <span className="text-accent text-xs sm:text-sm font-medium">
                  {item.duration}
                </span>
                <h3
                  className={
                    compact
                      ? "text-base sm:text-lg font-semibold leading-snug"
                      : "text-xl max-w-[260px] min-h-[60px] text-center lg:text-left"
                  }
                >
                  {item.position}
                </h3>
                <div className="flex items-center gap-2.5">
                  <span className="w-[6px] h-[6px] rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.8)]" />
                  <p className={`text-white/65 ${compact ? "text-xs sm:text-sm" : ""}`}>
                    {item.company}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (tab === "education") {
    return (
      <div className={`flex flex-col ${compact ? "gap-4 text-left" : "gap-[30px] text-center xl:text-left"}`}>
        <div>
        {!compact && (
          <h3 className="text-3xl sm:text-4xl font-bold">
            {education.title}
          </h3>
        )}
          <p className={`text-white/60 text-xs sm:text-base leading-relaxed mt-1.5 ${compact ? "" : "max-w-[600px] mx-auto xl:mx-0 mt-4"}`}>
            {education.description}
          </p>
        </div>

        <div className="overflow-visible">
          <ul className={`grid grid-cols-1 ${compact ? "gap-3.5" : "lg:grid-cols-2 gap-[30px]"}`}>
            {education.items.map((item, index) => (
              <li
                key={index}
                className={`rounded-2xl flex flex-col justify-center gap-1 ${
                  compact
                    ? `py-4 px-4 items-start ${COMPACT_TILE_STYLE}`
                    : "soft3d-tile h-[184px] py-6 px-6 items-center lg:items-start"
                }`}
              >
                <span className="text-accent text-xs sm:text-sm font-medium">
                  {item.duration}
                </span>
                <h3
                  className={
                    compact
                      ? "text-base sm:text-lg font-semibold leading-snug"
                      : "text-xl max-w-[260px] min-h-[60px] text-center lg:text-left"
                  }
                >
                  {item.degree}
                </h3>
                <div className="flex items-center gap-2.5">
                  <span className="w-[6px] h-[6px] rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.8)]" />
                  <p className={`text-white/65 ${compact ? "text-xs sm:text-sm" : ""}`}>
                    {item.institution}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${compact ? "gap-4 text-left" : "gap-6 text-center xl:text-left"}`}>
      {!compact && (
        <h3 className="text-3xl sm:text-4xl font-bold">
          Interests
        </h3>
      )}

      <ul
        className={`grid grid-cols-1 gap-3 text-white/80 ${
          compact ? "text-xs sm:text-sm" : "sm:grid-cols-2 gap-4 max-w-[760px] mx-auto xl:mx-0"
        }`}
      >
        {interests.map((interest, idx) => (
          <li
            key={idx}
            className={`rounded-2xl ${
              compact ? `p-3.5 ${COMPACT_TILE_STYLE}` : "soft3d-tile p-4"
            }`}
          >
            • {interest}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("about");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMobileSelect = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  return (
    <section id="about" className="py-6 xl:py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 0.3, duration: 0.4, ease: "easeIn" },
        }}
        className="w-full py-10 xl:py-16"
      >
        <div className="container mx-auto">
          {/* Mobile Glassy Sidebar Layout */}
          <div className="xl:hidden">
            <h3 className="text-3xl sm:text-4xl font-bold text-center mb-3">
              {activeTab === "about"
                ? about.title
                : activeTab === "experience"
                ? experience.title
                : activeTab === "education"
                ? education.title
                : "Interests"}
            </h3>
            <div className="relative flex items-stretch rounded-3xl bg-[#181822]/85 backdrop-blur-xl shadow-[0_14px_34px_-8px_rgba(0,0,0,0.28),inset_0_2px_10px_rgba(255,255,255,0.06)] p-1.5 overflow-hidden min-h-[430px]">
              {/* Left Compact Glassy Icon Rail */}
              <aside
                aria-label="About section navigation"
                className="w-[54px] shrink-0 flex flex-col items-center justify-start py-3 relative z-10"
              >
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Expand sidebar"
                  className="soft3d-tile w-9 h-9 rounded-full flex items-center justify-center text-accent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="w-full flex flex-col gap-2.5 my-5">
                  {navTabs.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleMobileSelect(item.id)}
                        aria-label={item.label}
                        className={`relative w-full h-11 flex items-center justify-center transition-colors ${
                          isActive
                            ? "text-accent"
                            : "text-white/65 hover:text-white"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="aboutMobileRailPill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-y-0 left-1 right-0 rounded-l-2xl bg-[#282836]"
                          >
                            {/* Top-right concave liquid fillet */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-3 right-0 w-3 h-3"
                              style={{
                                background:
                                  "radial-gradient(circle at 0 0, transparent 12px, #282836 12.5px)",
                              }}
                            />
                            {/* Bottom-right concave liquid fillet */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-3 right-0 w-3 h-3"
                              style={{
                                background:
                                  "radial-gradient(circle at 0 100%, transparent 12px, #282836 12.5px)",
                              }}
                            />
                          </motion.span>
                        ) : (
                          <span className="soft3d-tile absolute inset-y-0.5 left-1.5 right-2 rounded-xl" />
                        )}
                        <Icon className="relative z-10 w-[18px] h-[18px]" />
                      </button>
                    );
                  })}
                </div>

                <span className="text-[9px] tracking-[0.22em] uppercase text-white/40 [writing-mode:vertical-rl] rotate-180 select-none">
                  {activeTab}
                </span>
              </aside>

              {/* Right Content Pane — seamlessly joined with the active tab */}
              <div className="flex-1 min-w-0 rounded-2xl bg-[#282836] p-2.5 sm:p-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <AboutTabPanel tab={activeTab} compact />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Expanded Glassy Sidebar Overlay (Glassy Sidebar V10 style) */}
              <AnimatePresence>
                {sidebarOpen && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => setSidebarOpen(false)}
                      className="absolute inset-0 z-20 bg-black/35 backdrop-blur-[2px]"
                    />

                    <motion.aside
                      aria-label="Expanded about navigation"
                      initial={{ x: "-100%", opacity: 0.6 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: "-100%", opacity: 0.6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-2 left-2 w-1/2 z-30 soft3d-glass rounded-2xl p-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-8">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between gap-2 px-1">
                          <p className="text-xs font-semibold text-white/80">
                            Profile &amp; Bio
                          </p>
                          <button
                            type="button"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Collapse sidebar"
                            className="soft3d-tile w-7 h-7 rounded-full flex items-center justify-center text-white/80 hover:text-accent shrink-0"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Sidebar Pill Items */}
                        <nav className="flex flex-col gap-2">
                          {navTabs.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleMobileSelect(item.id)}
                                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                                  isActive
                                    ? "soft3d-pill-accent font-semibold"
                                    : "soft3d-tile text-white/80 hover:text-white"
                                }`}
                              >
                                <Icon className="w-4 h-4 shrink-0" />
                                <span className="truncate">{item.label}</span>
                              </button>
                            );
                          })}
                        </nav>
                      </div>

                      {/* Bottom Status Card */}
                      <div className="soft3d-inset rounded-xl px-3 py-2 flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,153,0.9)]" />
                        <div className="leading-tight">
                          <p className="text-[11px] font-medium text-white">
                            Freelance
                          </p>
                          <p className="text-[10px] text-white/60">Available</p>
                        </div>
                      </div>
                    </motion.aside>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Tabs Layout */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="hidden xl:flex flex-row gap-[60px]"
          >
            <TabsList className="flex flex-col w-full lg:w-1/2 max-w-[380px] mx-0 gap-4">
              {navTabs.map((item) => (
                <TabsTrigger key={item.id} value={item.id}>
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="w-full">
              {navTabs.map((item) => (
                <TabsContent key={item.id} value={item.id} className="w-full">
                  <AboutTabPanel tab={item.id} />
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </div>
      </motion.div>
    </section>
  );
}
