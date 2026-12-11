"use client";

import { useState, useEffect } from "react";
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

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion } from "framer-motion";

const skillCategories = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "ai", label: "AI & LLMs" },
  { id: "frameworks", label: "Frameworks & Libraries" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Platforms" },
  { id: "core", label: "Core Competencies" },
];

const skills = {
  title: "My Skills",
  description:
    "Technologies, AI/LLM workflows, and engineering tools I build scalable software and intelligent systems with.",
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
      icon: <Workflow className="w-9 h-9" />,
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
      icon: <Sparkles className="w-9 h-9" />,
      name: "Prompt Engineering",
      category: "ai",
    },
    { icon: <SiLangchain />, name: "LangChain", category: "ai" },
    {
      icon: <Plug className="w-9 h-9" />,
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
    {
      icon: <SiReact />,
      name: "React / RN",
      tooltip: "React & React Native",
      category: "frameworks",
    },
    { icon: <SiTailwindcss />, name: "TailwindCSS", category: "frameworks" },

    // Databases & Storage
    { icon: <SiPostgresql />, name: "PostgreSQL", category: "databases" },
    { icon: <SiMysql />, name: "MySQL", category: "databases" },
    {
      icon: <Database className="w-9 h-9" />,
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
      icon: <Binary className="w-9 h-9" />,
      name: "DSA",
      tooltip: "Data Structures & Algorithms",
      category: "core",
    },
    {
      icon: <BrainCircuit className="w-9 h-9" />,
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

  // Detect mobile vs desktop (Tailwind sm breakpoint = 640px)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleIconClick = (key) => {
    if (!isMobile) return; // Only act in mobile mode
    if (timeoutId) clearTimeout(timeoutId);

    setVisibleSkill(key);
    const id = setTimeout(() => setVisibleSkill(null), 3000);
    setTimeoutId(id);
  };

  const renderSkillsGrid = (list, isCompact = false) => (
    <ul
      className={
        isCompact
          ? "grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 xl:gap-3"
          : "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 xl:gap-5"
      }
    >
      {list.map((skill) => {
        const isActive = isMobile && visibleSkill === skill.name;
        return (
          <li key={skill.name}>
            <TooltipProvider delayDuration={100}>
              <Tooltip>
                <TooltipTrigger
                  onClick={() => handleIconClick(skill.name)}
                  className={`group w-full bg-[#232329] rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-300 hover:bg-[#2a2a32] ${
                    isCompact
                      ? "h-[90px] px-2 py-1.5 gap-1"
                      : "h-[112px] px-3 gap-2"
                  }`}
                >
                  <div
                    className={`text-4xl transition-colors duration-300 ${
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
                    className={`text-xs sm:text-sm font-medium leading-tight transition-colors duration-300 ${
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
    <section id="skills" className="py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.4 } }}
        className="w-full pt-4 pb-16"
      >
        <div className="container mx-auto">
          <div className="flex flex-col gap-[30px]">
            {/* Heading */}
            <div className="flex flex-col gap-[20px] text-center xl:text-left">
              <h3 className="text-4xl font-bold">{skills.title}</h3>
              <p className="max-w-[1000px] text-white/60 mx-auto xl:mx-0">
                {skills.description}
              </p>
            </div>

            {/* Category filter tabs */}
            <Tabs defaultValue="all" className="flex flex-col gap-[30px]">
              <TabsList className="flex flex-wrap justify-center xl:justify-start gap-2 bg-transparent p-0">
                {skillCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="w-auto px-4 py-2 text-sm"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {skillCategories.map((category) => {
                const filteredSkills =
                  category.id === "all"
                    ? skills.skillList
                    : skills.skillList.filter(
                        (skill) => skill.category === category.id
                      );

                return (
                  <TabsContent
                    key={category.id}
                    value={category.id}
                    className="w-full min-h-0"
                  >
                    {renderSkillsGrid(filteredSkills, category.id === "all")}
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
