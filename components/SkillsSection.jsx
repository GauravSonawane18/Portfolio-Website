"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiScikitlearn,
  SiPandas,
  SiReact,
  SiOpenai,
  SiClaude,
  SiGooglegemini,
  SiLangchain,
  SiFastapi,
  SiNumpy,
  SiStreamlit,
  SiJsonwebtokens,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbSql, TbApi, TbVector } from "react-icons/tb";
import {
  Workflow,
  Sparkles,
  Plug,
  Database,
  Binary,
  BrainCircuit,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion } from "framer-motion";

const skillCategories = [
  {
    id: "languages",
    label: "Programming Languages",
    spanClass: "xl:col-span-4",
    gridClass: "grid-cols-3",
  },
  {
    id: "ai",
    label: "AI & LLMs",
    spanClass: "xl:col-span-8",
    gridClass: "grid-cols-4",
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    spanClass: "xl:col-span-8",
    gridClass: "grid-cols-4",
  },
  {
    id: "databases",
    label: "Databases",
    spanClass: "xl:col-span-4",
    gridClass: "grid-cols-3",
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    spanClass: "xl:col-span-6",
    gridClass: "grid-cols-4",
  },
  {
    id: "core",
    label: "Core Competencies",
    spanClass: "xl:col-span-6",
    gridClass: "grid-cols-3",
  },
];

const skills = {
  title: "My Skills",
  description:
    "Skills forged through curiosity, real-world builds, and continuous iteration along my engineering journey.",
  skillList: [
    // Programming Languages
    { icon: <FaPython />, name: "Python", category: "languages" },
    { icon: <FaJava />, name: "Java", category: "languages" },
    { icon: <TbSql />, name: "SQL", category: "languages" },

    // AI & LLMs
    {
      icon: <SiOpenai />,
      name: "OpenAI",
      tooltip: "LLM APIs (OpenAI)",
      category: "ai",
    },
    {
      icon: <SiClaude />,
      name: "Claude",
      tooltip: "LLM APIs (Claude)",
      category: "ai",
    },
    {
      icon: <SiGooglegemini />,
      name: "Gemini",
      tooltip: "LLM APIs (Gemini)",
      category: "ai",
    },
    {
      icon: <Workflow className="w-[1em] h-[1em]" />,
      name: "RAG Pipelines",
      tooltip: "Retrieval-Augmented Generation Pipelines",
      category: "ai",
    },
    {
      icon: <TbVector />,
      name: "Embeddings",
      tooltip: "Vector Embeddings & Semantic Search",
      category: "ai",
    },
    {
      icon: <Sparkles className="w-[1em] h-[1em]" />,
      name: "Prompt Engineering",
      category: "ai",
    },
    { icon: <SiLangchain />, name: "LangChain", category: "ai" },
    {
      icon: <Plug className="w-[1em] h-[1em]" />,
      name: "MCP",
      tooltip: "Model Context Protocol (MCP)",
      category: "ai",
    },

    // Libraries & Frameworks
    { icon: <SiFastapi />, name: "FastAPI", category: "frameworks" },
    { icon: <TbApi />, name: "RESTful APIs", category: "frameworks" },
    { icon: <SiPandas />, name: "Pandas", category: "frameworks" },
    { icon: <SiNumpy />, name: "NumPy", category: "frameworks" },
    { icon: <SiScikitlearn />, name: "Scikit-Learn", category: "frameworks" },
    { icon: <SiStreamlit />, name: "Streamlit", category: "frameworks" },
    { icon: <SiTailwindcss/>, name: "TailwindCSS", category: "frameworks"},
    {
      icon: <SiReact />,
      name: "React / RN",
      tooltip: "React & React Native",
      category: "frameworks",
    },

    // Databases & Storage
    { icon: <SiPostgresql />, name: "PostgreSQL", category: "databases" },
    { icon: <SiMysql />, name: "MySQL", category: "databases" },
    {
      icon: <Database className="w-[1em] h-[1em]" />,
      name: "ChromaDB",
      tooltip: "ChromaDB (Vector Index)",
      category: "databases",
    },

    // Tools & Platforms
    { icon: <FaGitAlt />, name: "Git", category: "tools" },
    { icon: <FaGithub />, name: "GitHub", category: "tools" },
    { icon: <VscVscode />, name: "VS Code", category: "tools" },
    { icon: <SiPostman />, name: "Postman", category: "tools" },

    // Core Competencies
    {
      icon: <Binary className="w-[1em] h-[1em]" />,
      name: "DSA",
      tooltip: "Data Structures & Algorithms",
      category: "core",
    },
    {
      icon: <BrainCircuit className="w-[1em] h-[1em]" />,
      name: "Problem Solving",
      tooltip: "Analytical Problem-Solving",
      category: "core",
    },
    {
      icon: <SiJsonwebtokens />,
      name: "API Security",
      tooltip: "API Security (JWT, Role-Based Access)",
      category: "core",
    },
  ],
};

export default function SkillsSection() {
  const [visibleSkill, setVisibleSkill] = useState(null);
  const [timeoutId, setTimeoutId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeCardId, setActiveCardId] = useState(skillCategories[0].id);
  const cardRefs = useRef({});

  // Detect mobile vs desktop (Tailwind sm breakpoint = 640px)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Highlight whichever category card is currently upfront in the mobile viewport
  useEffect(() => {
    if (!isMobile) return;

    const updateUpfrontCard = () => {
      const viewportCenter = window.innerHeight * 0.5;
      let closestId = skillCategories[0].id;
      let minDistance = Infinity;

      for (const category of skillCategories) {
        const el = cardRefs.current[category.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestId = category.id;
        }
      }

      setActiveCardId(closestId);
    };

    updateUpfrontCard();
    window.addEventListener("scroll", updateUpfrontCard, { passive: true });
    return () => window.removeEventListener("scroll", updateUpfrontCard);
  }, [isMobile]);

  const handleIconClick = (key) => {
    if (!isMobile) return; // Only act in mobile mode
    if (timeoutId) clearTimeout(timeoutId);

    setVisibleSkill(key);
    const id = setTimeout(() => setVisibleSkill(null), 3000);
    setTimeoutId(id);
  };

  const renderSkillsGrid = (list, gridClass) => (
    <ul className={`grid gap-1.5 sm:gap-2.5 ${gridClass}`}>
      {list.map((skill) => {
        const isActive = isMobile && visibleSkill === skill.name;
        return (
          <li key={skill.name}>
            <TooltipProvider delayDuration={100}>
              <Tooltip>
                <TooltipTrigger
                  onClick={() => handleIconClick(skill.name)}
                  className="soft3d-tile group w-full h-[58px] sm:h-[78px] px-1.5 py-1 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center gap-1 text-center cursor-pointer"
                >
                  <div
                    className={`text-[22px] sm:text-3xl transition-colors duration-300 ${
                      isMobile
                        ? isActive
                          ? "text-accent"
                          : "text-white"
                        : "group-hover:text-accent text-white"
                    }`}
                  >
                    {skill.icon}
                  </div>
                  <p
                    className={`text-[9px] sm:text-xs font-medium leading-tight transition-colors duration-300 ${
                      isMobile
                        ? isActive
                          ? "text-accent"
                          : "text-white/80"
                        : "text-white/80 group-hover:text-white"
                    }`}
                  >
                    {skill.name}
                  </p>
                </TooltipTrigger>

                {!isMobile && (
                  <TooltipContent>
                    <p>{skill.tooltip ?? skill.name}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="skills" className="py-6 md:py-10 xl:py-14">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.4 } }}
        className="w-full"
      >
        <div className="container mx-auto">
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* Heading */}
            <div className="flex flex-col gap-2 text-center xl:text-left">
              <h3 className="text-3xl sm:text-4xl font-bold">{skills.title}</h3>
              <p className="w-full text-white/60 text-xs sm:text-base leading-relaxed">
                {skills.description}
              </p>
            </div>

            {/* Category-wise Skills Bento Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 sm:gap-4">
              {skillCategories.map((category) => {
                const categorySkills = skills.skillList.filter(
                  (skill) => skill.category === category.id
                );
                const isUpfront = isMobile && activeCardId === category.id;

                return (
                  <motion.div
                    key={category.id}
                    ref={(el) => {
                      cardRefs.current[category.id] = el;
                    }}
                    animate={
                      isMobile
                        ? {
                            scale: isUpfront ? 1.03 : 0.98,
                            y: isUpfront ? -4 : 0,
                          }
                        : { scale: 1, y: 0 }
                    }
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`soft3d-surface relative rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 flex flex-col gap-1.5 transition-shadow duration-500 ease-out ${
                      isUpfront
                        ? "z-10 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.28),0_0_24px_-4px_rgba(0,255,153,0.24),inset_0_3px_14px_rgba(255,255,255,0.1)]"
                        : ""
                    } ${category.spanClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-semibold text-accent tracking-wide">
                        {category.label}
                      </h4>
                      <span className="soft3d-inset px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-medium text-white/65">
                        {categorySkills.length}
                      </span>
                    </div>

                    <div className="w-full h-[1px] bg-white/10" />

                    {renderSkillsGrid(categorySkills, category.gridClass)}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
