"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useMotionValue, useTransform } from "framer-motion";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "Generative AI, RAG System, Backend Engineering",
    title: "Auditable AI Recruitment Assistant",
    description:
      "An evidence-grounded hiring assistant that evaluates resumes against job descriptions using a RAG pipeline to generate citation-backed explanations instead of opaque rankings. Includes a self-auditing LLM verification layer with confidence scoring and bias-aware guardrails to block ethically unsafe hiring decisions.",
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
    category: "Generative AI, Real-Time Chat, Mobile App",
    title: "AI-Powered Medical Assistant",
    description:
      "A real-time patient consultation mobile app powered by OpenAI and WebSockets for live conversational interaction. Features a human-in-the-loop doctor review workflow to escalate high-risk queries, backed by PostgreSQL and secured with JWT authentication and role-based access control.",
    stack: [
      { name: "OpenAI API" },
      { name: "FastAPI" },
      { name: "React Native" },
      { name: "PostgreSQL" },
      { name: "WebSockets" },
      { name: "REST APIs" },
      { name: "JWT" },
    ],
    image: "/assets/work/thumb02.png",
    live: "",
    github:
      "https://github.com/GauravSonawane18/AI-Powered-Medical-Assistant",
  },

  {
    num: "03",
    category: "Machine Learning, Content-Based Filtering, Data Science",
    title: "CineScout - Movie Recommendation Engine",
    description:
      "A content-based movie discovery app that combines genre, cast, and keyword metadata to rank similar titles using cosine similarity. Deployed as a responsive, interactive web interface for quick movie exploration.",
    stack: [
      { name: "Python" },
      { name: "Scikit-Learn" },
      { name: "Streamlit" },
      { name: "Pandas" },
      { name: "Cosine Similarity" },
      { name: "Machine Learning" },
      { name: "TMDB API" },
    ],
    image: "/assets/work/thumb01.png",
    live: "https://cinescout.streamlit.app",
    github:
      "https://github.com/GauravSonawane18/Movie-Recommendation-Engine",
  },
];

export default function ProjectsSection() {
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    tiltX.set((y / rect.height - 0.5) * -15);
    tiltY.set((x / rect.width - 0.5) * 15);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % projects.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="projects" className="relative pt-4 pb-24">
      <div className="flex justify-center gap-6 mt-4 mb-4 flex-wrap">
        {projects.map((project, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`
              px-5 py-2 rounded-full text-lg font-medium transition-all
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
      </div>

      <div className="xl:sticky xl:top-28 container mx-auto flex flex-col xl:flex-row gap-6 xl:gap-8 items-center">
        {/* LEFT — PRODUCT INFO */}
        <div className="w-full xl:w-1/2">
          <AnimatePresence mode="wait">
            <motion.div
              key={projects[activeIndex]?.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              <span className="text-accent text-sm tracking-widest uppercase">
                {projects[activeIndex]?.category}
              </span>

              <h2 className="text-4xl xl:text-5xl font-bold">
                {projects[activeIndex]?.title}
              </h2>

              <p className="text-white/60">
                {projects[activeIndex]?.description}
              </p>

              {/* Tech stack */}
              <ul className="flex flex-wrap gap-3 text-accent">
                {projects[activeIndex]?.stack.map((tech, i) => (
                  <li key={i} className="text-sm">
                    #{tech.name}
                  </li>
                ))}
              </ul>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={projects[activeIndex]?.github}
                  target="_blank"
                  className="soft3d-tile px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium group"
                >
                  <BsGithub className="text-lg group-hover:text-accent transition" />
                  <span className="group-hover:text-accent transition">
                    Source Code
                  </span>
                </Link>

                {projects[activeIndex]?.live?.trim() && (
                  <Link
                    href={projects[activeIndex]?.live}
                    target="_blank"
                    className="soft3d-pill-accent px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold"
                  >
                    <BsArrowUpRight className="text-lg" />
                    <span>Live Demo</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — PRODUCT VISUAL */}
        <div className="w-full xl:w-1/2">
          <AnimatePresence mode="wait">
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full h-[240px] sm:h-[300px] xl:h-[420px] rounded-xl xl:rounded-2xl overflow-hidden xl:shadow-[0_0_80px_rgba(0,255,153,0.15)]"
            >
              <Image
                src={projects[activeIndex]?.image}
                fill
                className="object-cover"
                alt={projects[activeIndex]?.title || "Project preview"}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
