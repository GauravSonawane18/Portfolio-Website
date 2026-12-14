"use client";

import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import NpxCard from "@/components/NpxCard";

import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import { useMotionValue, useTransform } from "framer-motion";

import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { SectionFocusProvider, SectionFocus } from "@/components/SectionFocus";

const Home = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  return (
    <SectionFocusProvider>
    <main className="h-full">
      {/* Main Home Section */}
      <SectionFocus id="home">
      <section
        id="home"
        onMouseMove={(e) => {
          if (window.matchMedia("(pointer: fine)").matches) {
            mouseX.set(e.clientX - window.innerWidth / 2);
            mouseY.set(e.clientY - window.innerHeight / 2);
          }
        }}
        className="min-h-dvh items-center pt-[84px] sm:pt-24 xl:pt-36 relative"
      >
        <div className="container mx-auto h-full">
          <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-0 xl:pb-4">
            {/* text */}
            <div className="text-center xl:text-left order-2 xl:order-none px-4">
              <span className="soft3d-tile inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm text-accent font-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_#00ff99]" />
                Software Developer
              </span>
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.12 },
                  },
                }}
                className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)]"
              >
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="block"
                >
                  Hello I&apos;m
                </motion.span>

                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="block text-accent"
                >
                  Gaurav Sonawane
                </motion.span>
              </motion.h1>
              <span className="text-base sm:text-lg text-white/60 block mb-0 sm:mb-1 leading-snug">
                Tech Tamer
              </span>
              <span className="text-base sm:text-lg text-white/60 block mb-4 sm:mb-1 leading-snug">
                Converts air into code
              </span>{" "}
              <br className="hidden sm:block" />
              {/* Button and Socials */}
              <div className="flex flex-col xl:flex-row items-center gap-4 sm:gap-8">
                <a
                  href="./assets/Gaurav Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="uppercase flex items-center gap-2 max-sm:h-9 max-sm:px-4"
                  >
                    <span>Download CV</span>
                    <FiDownload className="text-xl" />
                  </Button>
                </a>
                <div className="hidden sm:block sm:mb-8 xl:mb-0">
                  <Social
                    containerStyles="flex gap-5"
                    iconStyles="soft3d-tile w-9 h-9 sm:w-12 sm:h-12 rounded-full flex justify-center items-center text-accent text-base hover:soft3d-pill-accent hover:text-primary"
                  />
                </div>
              </div>
              <div className="mt-[7px] sm:mt-0 lg:pt-6 md:pt-4 sm:pt-2">
                <NpxCard />
              </div>  
            </div>
            {/* photo */}
            <motion.div
              style={{
                x: useTransform(mouseX, [-500, 500], [-20, 20]),
                y: useTransform(mouseY, [-500, 500], [-20, 20]),
              }}
            >
              <Photo />
            </motion.div>
          </div>
        </div>
        <Stats />
      </section>
      </SectionFocus>

      {/* OTHER SECTIONS */}
      <SectionFocus id="skills">
        <SkillsSection />
      </SectionFocus>
      <SectionFocus id="projects">
        <ProjectsSection />
      </SectionFocus>
      <SectionFocus id="about">
        <AboutSection />
      </SectionFocus>
      <SectionFocus id="contact">
        <ContactSection />
      </SectionFocus>
    </main>
    </SectionFocusProvider>
  );
};

export default Home;
