"use client";

import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import React, { useEffect, useState, useCallback } from "react";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    num: "01",
    category: "Generative AI, RAG Systems, Backend Engineering",
    title: "Auditable AI Recruitment Assistant",
    description:
      "Built a RAG pipeline over resumes and job descriptions that returns citation-backed hiring explanations, grounding every recommendation in retrieved evidence instead of producing opaque rankings. Added a self-auditing LLM layer that verifies each recommendation against retrieved evidence with a confidence score, implemented bias-aware guardrails and refusal logic, and developed the end-to-end FastAPI backend serving the retrieval, audit, and guardrail pipeline.",
    stack: [
      { name: "LLMs" },
      { name: "RAG" },
      { name: "ChromaDB" },
      { name: "FastAPI" },
      { name: "Python" },
      { name: "Guardrails" },
      { name: "Vector Search" },
    ],
    image: "/assets/work/thumb03.png",
    live: "",
    github:
      "https://github.com/GauravSonawane18/Auditable-AI-Recruitment-Assistant",
  },

  {
    num: "02",
    category: "Generative AI, Mobile Application Development",
    title: "AI-Powered Medical Assistant",
    description:
      "Built a mobile medical assistant app with an OpenAI-powered chatbot for real-time patient interaction. Developed the FastAPI backend with REST APIs and WebSockets for live chat stored in PostgreSQL, implemented a human-in-the-loop doctor review system for high-risk queries, and secured the platform with JWT-based authentication and role-based access control.",
    stack: [
      { name: "OpenAI API" },
      { name: "FastAPI" },
      { name: "React Native" },
      { name: "PostgreSQL" },
      { name: "WebSockets" },
      { name: "REST APIs" },
      { name: "JWT" },
      { name: "RBAC" },
    ],
    image: "/assets/work/thumb02.png",
    live: "",
    github:
      "https://github.com/GauravSonawane18/AI-Powered-Medical-Assistant",
  },

  {
    num: "03",
    category: "Machine Learning, Web Application Development",
    title: "CineScout - Movie Recommendation Engine",
    description:
      "Built a content-based recommender that combines genre, cast, and keyword metadata with Pandas and ranks similar movies using cosine similarity in Scikit-Learn. Deployed as an interactive Streamlit web app for a seamless user experience.",
    stack: [
      { name: "Python" },
      { name: "Scikit-Learn" },
      { name: "Streamlit" },
      { name: "Pandas" },
      { name: "Cosine Similarity" },
      { name: "Machine Learning" },
    ],
    image: "/assets/work/thumb01.png",
    live: "https://cinescout.streamlit.app",
    github:
      "https://github.com/GauravSonawane18/Movie-Recommendation-Engine",
  },
];

function getCircularOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

function ProjectActions({ project, className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 sm:gap-3 ${className}`}>
      <Link
        href={project.github}
        target="_blank"
        className="soft3d-tile px-2.5 py-1 rounded-full flex items-center gap-1 text-[10px] sm:text-xs font-medium whitespace-nowrap group"
      >
        <BsGithub className="text-xs sm:text-sm group-hover:text-accent transition" />
        <span className="group-hover:text-accent transition">Source Code</span>
      </Link>

      {project.live?.trim() && (
        <Link
          href={project.live}
          target="_blank"
          className="soft3d-pill-accent px-2.5 py-1 rounded-full flex items-center gap-1 text-[10px] sm:text-xs font-semibold whitespace-nowrap"
        >
          <BsArrowUpRight className="text-xs sm:text-sm" />
          <span>Live Demo</span>
        </Link>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [expandedNum, setExpandedNum] = useState(null);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const resetTilt = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
  }, [tiltX, tiltY]);

  const goToSlide = useCallback(
    (nextIndex) => {
      setActiveIndex(nextIndex);
      setExpandedNum(null);
      resetTilt();
    },
    [resetTilt]
  );

  const stepSlide = useCallback(
    (delta) => {
      setActiveIndex(
        (prevIndex) => (prevIndex + delta + projects.length) % projects.length
      );
      setExpandedNum(null);
      resetTilt();
    },
    [resetTilt]
  );

  const handleMouseMove = (e) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    tiltX.set((y / rect.height - 0.5) * -12);
    tiltY.set((x / rect.width - 0.5) * 12);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") stepSlide(1);
      if (e.key === "ArrowLeft") stepSlide(-1);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stepSlide]);

  return (
    <section id="projects" className="relative py-6 md:py-10 xl:py-14 overflow-x-clip">
      {/* Header + Carousel Controls */}
      <div className="container mx-auto relative flex flex-col xl:flex-row items-center justify-center gap-3 mt-4 mb-3 md:mb-4">
        <h3 className="text-3xl sm:text-4xl font-bold text-center xl:text-left xl:absolute xl:left-[72px]">
          Projects
        </h3>

        <div className="flex justify-center items-center gap-3 sm:gap-5 flex-wrap">
        <button
          type="button"
          onClick={() => stepSlide(-1)}
          aria-label="Previous project"
          className="soft3d-tile w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white/75 hover:text-accent"
        >
          <PiCaretLeftBold className="text-xs sm:text-sm" />
        </button>

        {projects.map((project, index) => (
          <button
            type="button"
            key={project.num}
            onClick={() => goToSlide(index)}
            className={`
              px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all
              ${
                activeIndex === index
                  ? "soft3d-pill-accent font-bold"
                  : "soft3d-tile text-white/70 hover:text-accent"
              }
            `}
          >
            {project.num}
          </button>
        ))}

        <button
          type="button"
          onClick={() => stepSlide(1)}
          aria-label="Next project"
          className="soft3d-tile w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white/75 hover:text-accent"
        >
          <PiCaretRightBold className="text-xs sm:text-sm" />
        </button>
        </div>
      </div>

      {/* 3D Horizontal Card Carousel Stage */}
      <div className="container mx-auto pt-0 pb-4 md:pt-2 md:pb-4">
        <div
          className="grid grid-cols-1 items-start justify-items-center max-w-[1060px] mx-auto"
          style={{ perspective: "1400px" }}
        >
          {projects.map((project, index) => {
            const offset = getCircularOffset(
              index,
              activeIndex,
              projects.length
            );
            const isActive = offset === 0;

            return (
              <motion.article
                key={project.num}
                onClick={() => {
                  if (!isActive) goToSlide(index);
                }}
                initial={false}
                animate={{
                  x: isDesktop ? `${offset * 88}%` : `${offset * 105}%`,
                  scale: isActive ? 1 : 0.82,
                  rotateY: isDesktop ? offset * -18 : offset * -10,
                  opacity: isActive ? 1 : isDesktop ? 0.36 : 0,
                  zIndex: isActive ? 30 : 10,
                }}
                transition={{
                  duration: 1.05,
                  ease: [0.42, 0, 0.58, 1],
                  zIndex: { duration: 0 },
                }}
                drag={isActive ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (!isActive) return;
                  if (info.offset.x < -60 || info.velocity.x < -400) {
                    stepSlide(1);
                  } else if (info.offset.x > 60 || info.velocity.x > 400) {
                    stepSlide(-1);
                  }
                }}
                style={{ transformStyle: "preserve-3d" }}
                className={`col-start-1 row-start-1 w-full soft3d-surface rounded-3xl p-5 sm:p-8 xl:p-9 ${
                  isActive
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-pointer select-none"
                }`}
              >
                <div
                  className={`flex flex-col xl:flex-row gap-5 xl:gap-8 items-center ${
                    !isActive ? "pointer-events-none" : ""
                  }`}
                >
                  {/* LEFT — PROJECT INFO */}
                  <div className="w-full xl:w-[54%] space-y-3.5 sm:space-y-4">
                    <span className="text-accent text-xs sm:text-sm tracking-widest uppercase block">
                      {project.category}
                    </span>

                    <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold leading-tight">
                      {project.title}
                    </h2>

                    {/* Desktop/tablet: always show full description */}
                    <p className="hidden md:block text-white/65 text-xs sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    {/* Mobile: expandable detailed content */}
                    <div className="md:hidden">
                      <AnimatePresence initial={false}>
                        {expandedNum === project.num && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.32,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="text-white/65 text-xs sm:text-base leading-relaxed pt-1">
                              {project.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Tech stack */}
                    <ul className="flex flex-wrap gap-2.5 text-accent">
                      {project.stack.map((tech, i) => (
                        <li key={i} className="text-xs sm:text-sm">
                          #{tech.name}
                        </li>
                      ))}
                    </ul>

                    {/* Desktop CTAs */}
                    <ProjectActions
                      project={project}
                      className="hidden xl:flex pt-2"
                    />
                  </div>

                  {/* RIGHT — PROJECT VISUAL */}
                  <div className="w-full xl:w-[46%]">
                    <motion.div
                      onMouseMove={isActive ? handleMouseMove : undefined}
                      onMouseLeave={isActive ? resetTilt : undefined}
                      style={
                        isActive
                          ? {
                              rotateX: tiltX,
                              rotateY: tiltY,
                              transformStyle: "preserve-3d",
                            }
                          : undefined
                      }
                      className="relative w-full h-[210px] sm:h-[260px] xl:h-[340px] rounded-2xl overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
                    >
                      <Image
                        src={project.image}
                        fill
                        className="object-cover pointer-events-none select-none"
                        alt={project.title || "Project preview"}
                      />
                    </motion.div>
                  </div>

                  {/* Mobile/tablet bottom row: CTAs left + See more bottom-right */}
                  <div className="w-full xl:hidden flex items-center justify-between gap-2 pt-1">
                    <ProjectActions project={project} />

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedNum((prev) =>
                          prev === project.num ? null : project.num
                        )
                      }
                      className="md:hidden ml-auto shrink-0 soft3d-tile inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium text-accent whitespace-nowrap"
                    >
                      <span>
                        {expandedNum === project.num ? "See less" : "See more"}
                      </span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-300 ${
                          expandedNum === project.num ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
